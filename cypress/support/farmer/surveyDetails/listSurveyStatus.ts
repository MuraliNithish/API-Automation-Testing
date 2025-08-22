import { SurveyDetail } from "../../../types/farmer/surveyDetails/surveyList";
interface surveyStatus {
  farmerId: number;
  expectedStatus?: number;
}
Cypress.Commands.add("surveyStatus", ({ farmerId, expectedStatus = 200 }: surveyStatus) => {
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
    cy.surveyStatus({
      farmerId,
      expectedStatus,
    });
  });
};

Cypress.Commands.add("validListSurvey", () => getSurveyFromFixture("validListSurvey", 200));
Cypress.Commands.add("withoutListSurvey", () => getSurveyFromFixture("withoutListSurvey", 422));
Cypress.Commands.add("invalidListSurvey", () => getSurveyFromFixture("invalidListSurvey", 422));
Cypress.Commands.add("invalidSymbol", () => getSurveyFromFixture("invalidSymbol", 422));
Cypress.Commands.add("longSurveyFarmerId", () => getSurveyFromFixture("longSurveyFarmerId", 500));

