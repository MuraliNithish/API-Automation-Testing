import { liveStockPayload } from "../../../types/farmer/livestock";

interface ListLivestock {
  farmerId: number;
  expectedStatus?: number;
}

Cypress.Commands.add("liveStock", ({ farmerId,expectedStatus = 200 }: ListLivestock) => {
  const token = Cypress.env("authToken");
  return cy
    .request({
      method: "GET",
      url :`https://test.dteagritech.org/api/v1/livestock/?farmerId=${farmerId}`,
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

const getLivestockFromFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/livestock").then((data) => {
    const { farmerId } = data[fixtureKey];
    cy.liveStock({
      farmerId,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validFarmerId", () => getLivestockFromFixture("validFarmerId", 200));
Cypress.Commands.add("invalidFarmerId", () => getLivestockFromFixture("invalidFarmerId", 422));
Cypress.Commands.add("emptyFarmerId", () => getLivestockFromFixture("emptyFarmerId", 422));
Cypress.Commands.add("LongFarmerId", () => getLivestockFromFixture("LongFarmerId", 500));
Cypress.Commands.add("emptyString", () => getLivestockFromFixture("emptyString", 422));
Cypress.Commands.add("invalidsFarmerId", () => getLivestockFromFixture("invalidsFarmerId", 422));
Cypress.Commands.add("invalidLiveStockId", () => getLivestockFromFixture("invalidLiveStockId", 422));
Cypress.Commands.add("emptyLiveStockId", () => getLivestockFromFixture("emptyLiveStockId", 422));
Cypress.Commands.add("longLiveStockId", () => getLivestockFromFixture("longLiveStockId", 422));
Cypress.Commands.add("invalidsLiveStockId", () => getLivestockFromFixture("invalidsLiveStockId", 422));
