import { createLivestockPayload } from "../../../types/farmer/livestock";

interface CreateLivestock {
  payload: Partial<createLivestockPayload>;  
  expectedStatus?: number;
}
Cypress.Commands.add("createLivestock", ({ payload, expectedStatus = 200 }: CreateLivestock) => {
  const token = Cypress.env("authToken");
  cy.log("Request Body: " + JSON.stringify(payload));
  return cy
    .request({
      method: "POST",
      url: "https://test.dteagritech.org/api/v1/livestock",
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
const createLivestockFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/livestock").then((data) => {
    cy.createLivestock({
      payload: data[fixtureKey],
      expectedStatus,
    });
  });
};
Cypress.Commands.add("createLiveStock", () => createLivestockFixture("createLivestock", 200));
Cypress.Commands.add("withoutFarmerId", () => createLivestockFixture("withoutFarmerId", 422));
Cypress.Commands.add("withoutBreed", () => createLivestockFixture("withoutBreed", 422));
Cypress.Commands.add("withoutAge", () => createLivestockFixture("withoutAge", 422));
Cypress.Commands.add("withoutCount", () => createLivestockFixture("withoutCount", 422));
Cypress.Commands.add("withoutVaccinated", () => createLivestockFixture("withoutVaccinated", 422));
Cypress.Commands.add("withoutTags", () => createLivestockFixture("withoutTags", 422));
Cypress.Commands.add("withoutType", () => createLivestockFixture("withoutType", 422));
Cypress.Commands.add("withoutUsageId", () => createLivestockFixture("withoutUsageId", 422));
Cypress.Commands.add("withoutQuantity", () => createLivestockFixture("withoutQuantity", 422));
Cypress.Commands.add("withoutLookUp", () => createLivestockFixture("withoutLookUp", 422));
Cypress.Commands.add("withoutLookValue", () => createLivestockFixture("withoutLookValue", 422));
Cypress.Commands.add("withoutLiveStockUsage", () => createLivestockFixture("withoutLiveStockUsage", 422));
Cypress.Commands.add("invalidBreed", () => createLivestockFixture("invalidBreed", 422));
Cypress.Commands.add("invalidAge", () => createLivestockFixture("invalidAge", 422));
Cypress.Commands.add("invalidCount", () => createLivestockFixture("invalidCount", 422));
Cypress.Commands.add("invalidVaccinated", () => createLivestockFixture("invalidVaccinated", 422));
Cypress.Commands.add("invalidFarmerIds", () => createLivestockFixture("invalidFarmerIds", 422));
Cypress.Commands.add("invalidLookup", () => createLivestockFixture("invalidLookup", 422));
Cypress.Commands.add("invalidLookupNumber", () => createLivestockFixture("invalidLookupNumber", 422));
Cypress.Commands.add("invalidLookupValue", () => createLivestockFixture("invalidLookupValue", 422));
Cypress.Commands.add("invalidLookupValues", () => createLivestockFixture("invalidLookupValues", 422));
Cypress.Commands.add("invalidUsageId", () => createLivestockFixture("invalidUsageId", 500));
Cypress.Commands.add("invalidUsageIds", () => createLivestockFixture("invalidUsageIds", 422));
Cypress.Commands.add("invalidUsageIdLetters", () => createLivestockFixture("invalidUsageIdLetters", 500));
Cypress.Commands.add("invalidQuantity", () => createLivestockFixture("invalidQuantity", 422));
Cypress.Commands.add("invalidQuantityLetters", () => createLivestockFixture("invalidQuantityLetters", 500));