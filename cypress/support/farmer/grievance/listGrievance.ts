interface ListGrievance {
  expectedStatus?: number;
}

Cypress.Commands.add(
  "validList",
  ({ expectedStatus = 200 }: ListGrievance = {}) => {
    const token = Cypress.env("authToken");

    return cy
      .request({
        method: "GET",
        url: `https://test.dteagritech.org/api/v1/grievance`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        failOnStatusCode: false,
      })
      .then((response) => {
        cy.log("Response Body: " + JSON.stringify(response.body));
        expect(response.status).to.eq(expectedStatus);
      });
  }
);
