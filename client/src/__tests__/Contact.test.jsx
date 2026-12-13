import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import Contact from "../pages/Contact.jsx";
import { renderWithProviders } from "./testUtils.jsx";

describe("Contact page", () => {
  afterEach(() => vi.restoreAllMocks());

  it("shows all the form fields", () => {
    renderWithProviders(<Contact />);
    for (const label of [/first name/i, /last name/i, /contact number/i, /email address/i, /message/i]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
  });

  it("sends the message to /api/contacts", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({ ok: true, json: async () => ({}) });
    renderWithProviders(<Contact />);
    await userEvent.type(screen.getByLabelText(/first name/i), "Jane");
    await userEvent.type(screen.getByLabelText(/last name/i), "Doe");
    await userEvent.type(screen.getByLabelText(/email address/i), "jane@test.com");
    await userEvent.type(screen.getByLabelText(/message/i), "Hello!");
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe("/api/contacts");
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toMatchObject({ firstname: "Jane", lastname: "Doe", email: "jane@test.com", message: "Hello!" });
  });
});
