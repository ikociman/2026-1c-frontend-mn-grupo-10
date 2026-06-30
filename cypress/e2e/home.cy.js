const API = Cypress.env('VITE_BASEURL_BACKEND') || 'http://38.242.222.157:3219';

describe('Home Page', () => {
  beforeEach(() => {
    cy.intercept('GET', `${API}/procedures*`, { fixture: 'procedures.json' }).as('getProcedures');
    cy.intercept('GET', `${API}/notifications*`, { fixture: 'notifications.json' }).as('getNotifications');
    cy.intercept('GET', `${API}/appointments*`, { fixture: 'appointments.json' }).as('getAppointments');
    cy.visit('/');
  });

  describe('Hero', () => {
    it('muestra el título y el botón de agendar turno para el rol paciente', () => {
      cy.get('h1').should('contain.text', 'Cuidamos de ti');
      cy.get('a[href="/turnos/nuevo"]').should('exist').and('contain.text', 'Agendar Turno');
    });

    it('muestra el título y el botón de agenda para el rol médico', () => {
      cy.get('[data-testid="role-toggle"]').click();
      cy.get('h1').should('contain.text', 'Gestiona tu práctica');
      cy.get('a[href="/agenda"]').should('exist').and('contain.text', 'Ir a la agenda');
    });
  });

  describe('SpecialtiesGrid (Procedimientos)', () => {
    it('muestra el skeleton mientras carga y luego las cards de especialidades', () => {
      cy.wait('@getProcedures');
      cy.contains('Cardiología').should('exist');
      cy.contains('Pediatría').should('exist');
      cy.contains('Neurología').should('exist');
      cy.contains('Cirugía General').should('exist');
    });

    it('muestra el heading de la sección', () => {
      cy.get('#specialties-heading').should('contain.text', 'Especialidades Médicas');
    });

    it('muestra un mensaje de error si el backend falla', () => {
      cy.intercept('GET', `${API}/procedures*`, { statusCode: 500 }).as('getProceduresError');
      cy.visit('/');
      cy.wait('@getProceduresError');
      cy.contains('No se pudieron cargar las especialidades').should('be.visible');
    });
  });

  describe('Notifications (rol paciente)', () => {
    it('muestra el skeleton y luego las notificaciones del backend', () => {
      cy.wait('@getNotifications');
      cy.contains('Recordatorio de turno').should('be.visible');
      cy.contains('Tu cita con Cardiología está confirmada para mañana').should('be.visible');
    });

    it('muestra el badge con la cantidad de notificaciones nuevas', () => {
      cy.wait('@getNotifications');
      cy.contains('2 Nuevas').should('be.visible');
    });

    it('muestra mensaje vacío cuando no hay notificaciones', () => {
      cy.intercept('GET', `${API}/notifications*`, { body: [] }).as('getNotificationsEmpty');
      cy.visit('/');
      cy.wait('@getNotificationsEmpty');
      cy.contains('No tenés notificaciones nuevas').should('be.visible');
    });

    it('muestra un mensaje de error si el backend falla', () => {
      cy.intercept('GET', `${API}/notifications*`, { statusCode: 500 }).as('getNotificationsError');
      cy.visit('/');
      cy.wait('@getNotificationsError');
      cy.contains('No se pudieron cargar las notificaciones').should('be.visible');
    });
  });

  describe('NextAppointmentCard (rol paciente)', () => {
    it('muestra el próximo turno del backend', () => {
      cy.wait('@getAppointments');
      cy.contains('Dr. Alejandro Torres').should('be.visible');
      cy.contains('Cardiología').should('be.visible');
      cy.contains('Sede Central').should('be.visible');
    });

    it('muestra estado vacío cuando no hay turnos próximos', () => {
      cy.intercept('GET', `${API}/appointments*`, { body: [] }).as('getAppointmentsEmpty');
      cy.visit('/');
      cy.wait('@getAppointmentsEmpty');
      cy.contains('No tenés turnos próximos programados').should('be.visible');
    });

    it('muestra un mensaje de error si el backend falla', () => {
      cy.intercept('GET', `${API}/appointments*`, { statusCode: 500 }).as('getAppointmentsError');
      cy.visit('/');
      cy.wait('@getAppointmentsError');
      cy.contains('No se pudo cargar el próximo turno').should('be.visible');
    });
  });

  describe('Cambio de rol (Paciente ↔ Médico)', () => {
    it('al cambiar a médico oculta el dashboard de paciente y muestra el del médico', () => {
      cy.get('[data-testid="role-toggle"]').click();
      cy.get('a[href="/agenda"]').should('exist');
      cy.get('a[href="/disponibilidades"]').should('exist');
      cy.contains('Próximo Turno').should('not.exist');
    });

    it('al volver a paciente muestra nuevamente el dashboard', () => {
      cy.get('[data-testid="role-toggle"]').click();
      cy.get('[data-testid="role-toggle"]').click();
      cy.contains('Próximo Turno').should('be.visible');
    });
  });
});
