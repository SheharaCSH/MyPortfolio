import ManageList from "../components/ManageList.jsx";
import { useAuth } from "../AuthContext.jsx";

const contactFields = [
  { name: "firstname", label: "First name", type: "text" },
  { name: "lastname", label: "Last name", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "message", label: "Message", type: "textarea" },
];

export default function Messages() {
  const { isAdmin } = useAuth();

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-heading">Messages</h1>
        {isAdmin ? (
          <ManageList
            heading="Contact messages"
            endpoint="/api/contacts"
            fields={contactFields}
            titleField="firstname"
          />
        ) : (
          <p>Only the admin can view messages.</p>
        )}
      </div>
    </div>
  );
}