import { CIPayload } from "../../../types/farmer/customIdentifier";
interface ListPagination {
  page: number;
  limit:number;
  search:string|number;
  expectedStatus?: number;
}

Cypress.Commands.add("validList", ({ page,limit,search, expectedStatus = 200 }: ListPagination) => {
  const token = Cypress.env("authToken");

  return cy
    .request({
      method: "GET",
      url: `https://test.dteagritech.org/api/v1/identifier?page=${page}&limit=${limit}&search=${search}`,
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
    const { page,limit,search } = data[fixtureKey];
    cy.validList({
      page,limit,search,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validUser", () => getCIFromFixture("validList", 200));
Cypress.Commands.add("invalidUser", () => getCIFromFixture("invalidUser",422));

