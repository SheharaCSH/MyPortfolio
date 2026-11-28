import { useEffect, useState } from "react";
import { request } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export const entryFields = [
  { name: "title", label: "Title", type: "text" },
  { name: "firstname", label: "First name", type: "text" },
  { name: "lastname", label: "Last name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "completion", label: "Completion date", type: "date" },
  { name: "description", label: "Description", type: "textarea" },
];

export default function ManageList({
  heading,
  endpoint,
  fields,
  titleField = "title",
}) {
  const { token, isAdmin } = useAuth();
  const emptyForm = Object.fromEntries(fields.map((f) => [f.name, ""]));

  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      const data = await request(endpoint, { token });
      setItems(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadItems();
  }, [endpoint, token]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (editingId) {
        await request(`${endpoint}/${editingId}`, {
          method: "PUT",
          body: formData,
          token,
        });
      } else {
        await request(endpoint, { method: "POST", body: formData, token });
      }
      setFormData(emptyForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (item) => {
    const values = {};
    fields.forEach((f) => {
      const value = item[f.name] || "";
      values[f.name] = f.type === "date" ? String(value).slice(0, 10) : value;
    });
    setFormData(values);
    setEditingId(item._id);
  };

  const cancelEdit = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    setError("");
    try {
      await request(`${endpoint}/${id}`, { method: "DELETE", token });
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section style={{ marginTop: "3rem" }}>
      <h2 className="section-heading">{heading}</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {items.length === 0 && <p>No entries yet.</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li
            key={item._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
              marginBottom: "1rem",
            }}
          >
            <h3>{item[titleField]}</h3>
            {fields
              .filter((f) => f.name !== titleField && item[f.name])
              .map((f) => (
                <p key={f.name}>
                  <strong>{f.label}:</strong>{" "}
                  {f.type === "date"
                    ? String(item[f.name]).slice(0, 10)
                    : item[f.name]}
                </p>
              ))}
            {isAdmin && (
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => startEdit(item)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {isAdmin && (
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit entry" : "Add new entry"}</h3>
          {fields.map((f) => (
            <div className="form-row" key={f.name}>
              <label htmlFor={`${endpoint}-${f.name}`}>{f.label}</label>
              {f.type === "textarea" ? (
                <textarea
                  id={`${endpoint}-${f.name}`}
                  name={f.name}
                  rows={4}
                  value={formData[f.name]}
                  onChange={handleChange}
                />
              ) : (
                <input
                  id={`${endpoint}-${f.name}`}
                  name={f.name}
                  type={f.type}
                  value={formData[f.name]}
                  onChange={handleChange}
                />
              )}
            </div>
          ))}
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}