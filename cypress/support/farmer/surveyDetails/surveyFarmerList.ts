import { SurveyDetail } from "../../../types/farmer/surveyDetails/surveyList";
interface surveyFarmerList {
  surveyId: number;
  technicianId: number;
  farmerId: number;
  cropId: number;
  expectedStatus?: number;
}

Cypress.Commands.add(
  "surveyFarmerList",
  ({
    surveyId,
    technicianId,
    farmerId,
    cropId,
    expectedStatus = 200,
  }: surveyFarmerList) => {
    const token = Cypress.env("authToken");
    return cy
      .request({
        method: "GET",
        url: `https://test.dteagritech.org/api/v1/survey/crop/${surveyId}/${technicianId}/${farmerId}/${cropId}`,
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

const getSurveyFromFixture = (fixtureKey: string, expectedStatus: number) => {
  cy.fixture("farmer/surveyDetails/survey").then((data) => {
    const { surveyId, technicianId, farmerId, cropId } = data[fixtureKey];
    cy.surveyFarmerList({
      surveyId,
      technicianId,
      farmerId,
      cropId,
      expectedStatus,
    });
  });
};
Cypress.Commands.add("validFarmList", () =>
  getSurveyFromFixture("validFarmList", 200)
);
Cypress.Commands.add("emptyListSurveyFarm", () =>
  getSurveyFromFixture("emptyListSurveyFarm", 404)
);
Cypress.Commands.add("invalidSurveyIdFarm", () =>
  getSurveyFromFixture("invalidSurveyIdFarm", 500)
);
Cypress.Commands.add("invalidTechnicianIdFarm", () =>
  getSurveyFromFixture("invalidTechnicianIdFarm", 500)
);
Cypress.Commands.add("invalidFarmerIdFarm", () =>
  getSurveyFromFixture("invalidFarmerIdFarm", 500)
);
Cypress.Commands.add("invalidSymbolSurveyId", () =>
  getSurveyFromFixture("invalidSymbolSurveyId", 500)
);
Cypress.Commands.add("invalidSymbolTechnicalId", () =>
  getSurveyFromFixture("invalidSymbolTechnicalId", 404)
);
Cypress.Commands.add("invalidSymbolFarmerId", () =>
  getSurveyFromFixture("invalidSymbolFarmerId", 500)
);
Cypress.Commands.add("invalidSurveyFarm", () =>
  getSurveyFromFixture("invalidSurveyFarm", 500)
);
Cypress.Commands.add("LongSurveyFarm", () =>
  getSurveyFromFixture("LongSurveyFarm", 500)
);
