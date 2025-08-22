import { CIPayload } from "../../../types/farmer/customIdentifier"; 
interface CreateCIOptions {
  payload: Partial<CIPayload>;  
  expectedStatus?: number;
}
Cypress.Commands.add("createCI", ({ payload, expectedStatus = 200 }: CreateCIOptions) => {
  const token = Cypress.env("authToken");
  cy.log("Request Body: " + JSON.stringify(payload));
  return cy
    .request({
      method: "POST",
      url: "https://test.dteagritech.org/api/v1/identifier/add",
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
    cy.createCI({
      payload: data[fixtureKey],
      expectedStatus,
    });
  });
};

Cypress.Commands.add("createValidCI", () => createCIFromFixture("createCI", 200));
Cypress.Commands.add("existingValidCI", () => createCIFromFixture("existingValidCI", 409));
Cypress.Commands.add("emptyStringCI", () => createCIFromFixture("emptyStringCI", 422));
Cypress.Commands.add("createWithoutName", () => createCIFromFixture("createWithoutName", 422));
Cypress.Commands.add("createWithoutDesc", () => createCIFromFixture("createWithoutDesc", 422));
Cypress.Commands.add("createWithoutLength", () => createCIFromFixture("createWithoutLength", 422));
Cypress.Commands.add("createWithoutIsGlobal", () => createCIFromFixture("createWithoutIsGlobal", 422));
Cypress.Commands.add("createWithoutDocumentNeeded", () => createCIFromFixture("createWithoutDocumentNeeded", 422));
Cypress.Commands.add("createFalseCI", () => createCIFromFixture("createFalseCI", 200));
Cypress.Commands.add("existingFalseCI", () => createCIFromFixture("existingFalseCI", 409));
Cypress.Commands.add("createInvalidName", () => createCIFromFixture("createInvalidName", 422));
Cypress.Commands.add("createInvalidLength", () => createCIFromFixture("createInvalidLength", 422));
