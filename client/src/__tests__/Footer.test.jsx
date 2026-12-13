import { render, screen } from "@testing-library/react";
import Footer from "../components/Footer.jsx";

describe("Footer", () => {
  it("shows the copyright line with the current year", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
  });

  it("links to GitHub and LinkedIn in a new tab", () => {
    render(<Footer />);
    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", "https://github.com/SheharaCSH");
    expect(github).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });
});
