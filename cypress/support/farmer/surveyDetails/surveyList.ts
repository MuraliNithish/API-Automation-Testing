import { SurveyDetail } from "../../../types/farmer/surveyDetails/surveyList";
interface surveyList {
  farmerId: number;
  expectedStatus?: number;
}

Cypress.Commands.add("surveyDetailsList", ({ farmerId, expectedStatus = 200 }: surveyList) => {
  const token = Cypress.env("authToken");

  return cy
    .request({
      method: "GET",
      url: `https://test.dteagritech.org/api/v1/farmersurvey/filterlist?farmerId=${farmerId}`,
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

const getSurveyFromFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/surveyDetails/survey").then((data) => {
    const { farmerId } = data[fixtureKey];
    cy.surveyDetailsList({
      farmerId,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validSurveyList", () => getSurveyFromFixture("validSurveyList", 200));
Cypress.Commands.add("withoutFarmerId", () => getSurveyFromFixture("withoutFarmerId", 422));
Cypress.Commands.add("invalidFarmerId", () => getSurveyFromFixture("invalidFarmerId", 422));
Cypress.Commands.add("invalidFarmerIds", () => getSurveyFromFixture("invalidFarmerIds", 422));
Cypress.Commands.add("longFarmerId", () => getSurveyFromFixture("longFarmerId", 500));

