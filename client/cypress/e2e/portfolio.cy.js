// End-to-end tests: a real browser clicking through the portfolio like a visitor.
describe("My Portfolio - end to end", () => {
  const email = `cypress${Date.now()}@test.com`;
  const password = "cypress123";

  it("loads the home page", () => {
    cy.visit("/");
    cy.contains("h1", "Hi, I'm").should("be.visible");
    cy.contains("a", "Learn about me").should("have.attr", "href", "/about");
  });

  it("navigates to every page from the menu", () => {
    cy.visit("/");
    const pages = [
      ["About Me", "/about"],
      ["Projects", "/projects"],
      ["Education", "/education"],
      ["Services", "/services"],
      ["Contact", "/contact"],
    ];
    pages.forEach(([label, path]) => {
      cy.get("#primary-navigation").contains("a", label).click({ force: true });
      cy.location("pathname").should("eq", path);
      cy.get("main").should("not.be.empty");
    });
  });

  it("sends a message from the contact form", () => {
    cy.visit("/contact");
    cy.get("#firstName").type("Cypress");
    cy.get("#lastName").type("Tester");
    cy.get("#phone").type("4165550000");
    cy.get("#email").type("cypress@test.com");
    cy.get("#message").type("Hello from the Cypress end-to-end test!");
    cy.contains("button", "Send message").click();
    cy.location("pathname").should("eq", "/");
    cy.contains("your message was received").should("be.visible");
  });

  it("signs up a new user, signs in, and signs out", () => {
    cy.visit("/signup");
    cy.get("#name").type("Cypress User");
    cy.get("#email").type(email);
    cy.get("#password").type(password);
    cy.contains("button", "Sign Up").click();

    cy.location("pathname").should("eq", "/signin");
    cy.contains("h1", "Sign In").should("be.visible");
    cy.get("#email").type(email);
    cy.get("#password").type(password);
    cy.contains("button", "Sign In").click();

    cy.location("pathname").should("eq", "/");
    cy.contains("button", "Sign Out (Cypress User)").should("exist").click({ force: true });
    cy.get("#primary-navigation").contains("a", "Sign In").should("exist");
  });

  it("shows an error for a wrong password", () => {
    cy.visit("/signin");
    cy.get("#email").type(email);
    cy.get("#password").type("wrongpassword");
    cy.contains("button", "Sign In").click();
    cy.contains("Email and password don't match.").should("be.visible");
  });
});
