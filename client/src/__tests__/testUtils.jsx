import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../AuthContext.jsx";

// Render a component inside the router and auth context, like the real app.
export function renderWithProviders(ui, { route = "/" } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
}

// Pretend a user is signed in (same shape the sign-in API returns).
export function signInAs(role = "user") {
  localStorage.setItem(
    "auth",
    JSON.stringify({ token: "test-token", user: { _id: "1", name: "Test User", email: "t@test.com", role } })
  );
}
