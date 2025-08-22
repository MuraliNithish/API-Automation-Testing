import { GrievancePayload } from "../../../types/farmer/grievance";
interface CreateGrievance {
  payload: {
    actionTaken?: string;
    id?: number | string;
  };
  expectedStatus?: number;
}

Cypress.Commands.add("Grievance", ({ payload, expectedStatus = 200 }: CreateGrievance) => {
  const token = Cypress.env("authToken");
  cy.log("Request Body: " + JSON.stringify(payload));

  return cy
    .request({
      method: "POST",
      url: "https://test.dteagritech.org/api/v1/grievance/actiontaken",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: payload,
      failOnStatusCode: false,
    })
    .then((response) => {
      cy.log("Full Response: " + JSON.stringify(response.body));
      expect(response.status).to.eq(expectedStatus);
    });
});

const createCIFromFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/farmerCI").then((data) => {
    cy.Grievance({
      payload: data[fixtureKey],
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validGrievance", () => createCIFromFixture("validGrievance", 200));
Cypress.Commands.add("invalidGrievance", () => createCIFromFixture("invalidGrievance", 422));
Cypress.Commands.add("withoutActionTaken", () => createCIFromFixture("withoutActionTaken", 422));
Cypress.Commands.add("withoutId", () => createCIFromFixture("withoutId", 422));
Cypress.Commands.add("invalidId", () => createCIFromFixture("invalidId", 422));
Cypress.Commands.add("invalidIdString", () => createCIFromFixture("invalidIdString", 422));
