import { CIPayload } from "../../../types/farmer/customIdentifier";
interface ListCustomIdentifier {
  identifierId: number;
  expectedStatus?: number;
}

Cypress.Commands.add("validUserId", ({ identifierId, expectedStatus = 200 }: ListCustomIdentifier) => {
  const token = Cypress.env("authToken");

  return cy
    .request({
      method: "GET",
      url: `https://test.dteagritech.org/api/v1/identifier/${identifierId}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      failOnStatusCode: false,
    })
    .then((response) => {
      cy.log("Response Body: " + JSON.stringify(response.body));
      expect(response.status).to.eq(expectedStatus);
    });
});

const getCIFromFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/farmerCI").then((data) => {
    const { identifierId } = data[fixtureKey];
    cy.validUserId({
      identifierId,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validUser", () => getCIFromFixture("validUserId", 200));
Cypress.Commands.add("invalidId", () => getCIFromFixture("invalidId",422));
Cypress.Commands.add("stringUserId", () => getCIFromFixture("stringUserId",422));
Cypress.Commands.add("negativeUserId", () => getCIFromFixture("negativeUserId",422));
Cypress.Commands.add("nullUserId", () => getCIFromFixture("nullUserId",422));
