/* global cy, describe, expect, it */

const credentials = {
  email: "paciente@example.com",
  password: "password123",
};

function base64UrlEncode(value) {
  return btoa(JSON.stringify(value)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function createPatientToken() {
  const header = base64UrlEncode({ alg: "none", typ: "JWT" });
  const payload = base64UrlEncode({
    id: "patient-1",
    user_id: "patient-user-1",
    role: "Patient",
    exp: 4102444800,
  });

  return `${header}.${payload}.`;
}

describe("Login", () => {
  it("permite iniciar sesion y redirige al destino solicitado", () => {
    const token = createPatientToken();

    cy.intercept("POST", "**/login", (req) => {
      expect(req.body).to.deep.equal(credentials);
      req.reply(200, { data: { token } });
    }).as("login");

    cy.visit("/sesion/nueva?redirect=/turnos/confirmados");

    cy.contains("h1", "Iniciar sesión").should("be.visible");
    cy.contains("Ingresá a Sweet Medical.").should("be.visible");

    cy.get('input[name="email"]').type(credentials.email);
    cy.get('input[name="password"]').type(credentials.password);
    cy.get('input[name="password"]').should("have.attr", "type", "password");

    cy.get('button[aria-label="Mostrar contraseña"]').click();
    cy.get('input[name="password"]').should("have.attr", "type", "text");

    cy.contains("button", "Ingresar").click();

    cy.wait("@login");
    cy.window().then((win) => {
      expect(win.localStorage.getItem("access_token")).to.equal(token);
    });
    cy.location("pathname").should("equal", "/turnos/confirmados");
    cy.contains("h1", "Turnos confirmados").should("be.visible");
  });
});
