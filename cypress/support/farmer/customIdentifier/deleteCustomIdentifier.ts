import { CIPayload } from "../../../types/farmer/customIdentifier";
interface DeleteCustomIdentifier {
  id: number;
  expectedStatus?: number;
}

Cypress.Commands.add("deleteValidCI", ({ id, expectedStatus = 200 }: DeleteCustomIdentifier) => {
  const token = Cypress.env("authToken");

  return cy
    .request({
      method: "GET",
      url: `https://test.dteagritech.org/api/v1/identifier/${id}`,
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
    const { id } = data[fixtureKey];
    cy.deleteValidCI({
      id,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("deleteCI", () => getCIFromFixture("deleteValidCI", 200));
Cypress.Commands.add("invalidSymbol", () => getCIFromFixture("invalidSymbol",422));
Cypress.Commands.add("alreadyDeletedCI", () => getCIFromFixture("alreadyDeletedCI",422));
Cypress.Commands.add("invalidCI", () => getCIFromFixture("invalidCI",422));
Cypress.Commands.add("emptyCI", () => getCIFromFixture("emptyCI",422));
