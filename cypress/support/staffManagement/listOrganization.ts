import { OrganizationPayload } from "../../types/staff-Management/origanization";
interface ListOrganization {
  orgId: number;
  expectedStatus?: number;
}

Cypress.Commands.add("validOrganization", ({ orgId, expectedStatus = 200 }: ListOrganization) => {
  const token = Cypress.env("authToken");

  return cy
    .request({
      method: "GET",
      url :`https://test.dteagritech.org/api/v1/organization/${orgId}`,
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
  cy.fixture("staffManagement/organization").then((data) => {
    const { orgId } = data[fixtureKey];
    cy.validOrganization({
      orgId,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validOrgId", () => getCIFromFixture("validOrganization", 200));
Cypress.Commands.add("invalidOrgId", () => getCIFromFixture("invalidOrgId", 422));
Cypress.Commands.add("emptyString", () => getCIFromFixture("emptyString", 422));
Cypress.Commands.add("invalidOrgIdLength", () => getCIFromFixture("invalidOrgIdLength", 404));
Cypress.Commands.add("invalidSymbol", () => getCIFromFixture("invalidSymbol", 422));
Cypress.Commands.add("longOrgId", () => getCIFromFixture("longOrgId", 500));
