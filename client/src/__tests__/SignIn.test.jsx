import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import SignIn from "../pages/SignIn.jsx";
import { renderWithProviders } from "./testUtils.jsx";

describe("Sign In page", () => {
  afterEach(() => vi.restoreAllMocks());

  it("updates the fields as the user types", async () => {
    renderWithProviders(<SignIn />);
    await userEvent.type(screen.getByLabelText(/email address/i), "me@test.com");
    await userEvent.type(screen.getByLabelText(/password/i), "secret1");
    expect(screen.getByLabelText(/email address/i)).toHaveValue("me@test.com");
    expect(screen.getByLabelText(/password/i)).toHaveValue("secret1");
  });

  it("shows the server's error message when sign in fails", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      json: async () => ({ error: "Email and password don't match." }),
    });
    renderWithProviders(<SignIn />);
    await userEvent.type(screen.getByLabelText(/email address/i), "me@test.com");
    await userEvent.type(screen.getByLabelText(/password/i), "wrongpw");
    await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
    expect(await screen.findByText("Email and password don't match.")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith("/auth/signin", expect.objectContaining({ method: "POST" }));
  });

  it("saves the login when sign in succeeds", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ token: "abc", user: { _id: "1", name: "Me", role: "user" } }),
    });
    renderWithProviders(<SignIn />);
    await userEvent.type(screen.getByLabelText(/email address/i), "me@test.com");
    await userEvent.type(screen.getByLabelText(/password/i), "secret1");
    await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
    await vi.waitFor(() => expect(JSON.parse(localStorage.getItem("auth")).token).toBe("abc"));
  });
});
