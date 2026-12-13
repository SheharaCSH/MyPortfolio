import { screen } from "@testing-library/react";
import Navbar from "../components/Navbar.jsx";
import { renderWithProviders, signInAs } from "./testUtils.jsx";

describe("Navbar", () => {
  it("shows Sign In and Sign Up when nobody is signed in", () => {
    renderWithProviders(<Navbar />);
    expect(screen.getByRole("link", { name: "Sign In" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign Up" })).toBeInTheDocument();
    expect(screen.queryByText("Messages")).not.toBeInTheDocument();
  });

  it("shows Sign Out but no Messages link for a regular user", () => {
    signInAs("user");
    renderWithProviders(<Navbar />);
    expect(screen.getByRole("button", { name: /sign out \(test user\)/i })).toBeInTheDocument();
    expect(screen.queryByText("Messages")).not.toBeInTheDocument();
  });

  it("shows the Messages link for an admin", () => {
    signInAs("admin");
    renderWithProviders(<Navbar />);
    expect(screen.getByRole("link", { name: "Messages" })).toBeInTheDocument();
  });
});
