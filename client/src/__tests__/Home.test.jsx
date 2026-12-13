import { screen } from "@testing-library/react";
import Home from "../pages/Home.jsx";
import { renderWithProviders } from "./testUtils.jsx";

describe("Home page", () => {
  it("shows the welcome heading and both buttons", () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole("heading", { name: /hi, i'm/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /learn about me/i })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: /see my projects/i })).toHaveAttribute("href", "/projects");
  });
});
