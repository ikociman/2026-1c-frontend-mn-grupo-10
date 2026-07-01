/* global cy, describe, expect, it */

const doctorId = "doctor-1";
const headquarterId = "headquarter-1";

const availability = {
  weekDay: "MONDAY",
  startTime: "09:00:00",
  endTime: "13:00:00",
  headquarterId,
};

const doctor = {
  id: doctorId,
  name: "Dra. Cypress",
  headquartersIds: [headquarterId],
  availabilities: [availability],
};

const headquarter = {
  id: headquarterId,
  name: "Sede Centro",
  address: "Av. Siempre Viva 123",
};

function base64UrlEncode(win, value) {
  return win.btoa(JSON.stringify(value)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function setDoctorSession(win) {
  const header = base64UrlEncode(win, { alg: "none", typ: "JWT" });
  const payload = base64UrlEncode(win, {
    id: doctorId,
    user_id: "doctor-user-1",
    role: "Doctor",
    exp: 4102444800,
  });

  win.localStorage.setItem("access_token", `${header}.${payload}.`);
}

describe("Disponibilidades del doctor", () => {
  it("permite actualizar una disponibilidad enviando los mismos datos", () => {
    cy.intercept("GET", `**/doctors/${doctorId}`, doctor).as("getDoctor");
    cy.intercept("GET", "**/headquarters", [headquarter]).as("getHeadquarters");
    cy.intercept(
      "PATCH",
      `**/doctors/${doctorId}/availabilities/${availability.weekDay}/${availability.startTime}`,
      (req) => {
        expect(req.body).to.deep.equal(availability);
        req.reply(200, { ...doctor, availabilities: [availability] });
      },
    ).as("updateAvailability");

    cy.visit("/disponibilidades", { onBeforeLoad: setDoctorSession });

    cy.wait("@getDoctor");
    cy.wait("@getHeadquarters");

    cy.contains("09:00 - 13:00").should("be.visible");
    cy.contains("Sede Centro - Av. Siempre Viva 123").should("be.visible");

    cy.get('button[aria-label="Editar franja"]').click();
    cy.contains("Editar disponibilidad").should("be.visible");
    cy.get('select[name="weekDay"]').should("have.value", availability.weekDay);
    cy.get('input[name="startTime"]').should("have.value", "09:00");
    cy.get('input[name="endTime"]').should("have.value", "13:00");
    cy.get('select[name="headquarterId"]').should("have.value", headquarterId);

    cy.get('[role="dialog"]').contains("button", /^Agregar$/).click();

    cy.wait("@updateAvailability");
  });
});
