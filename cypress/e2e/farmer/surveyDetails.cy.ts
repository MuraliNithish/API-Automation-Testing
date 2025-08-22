describe("Survey Details - Create API Test Suite", () => {
  beforeEach(() => {
    cy.apiLogin(); 
  });
   it("validSurveyList with success response code-200", () => {
    cy.validSurveyList();
  });
   it("withoutFarmerId with success response code-422", () => {
    cy.withoutFarmerId();
  });
   it("invalidFarmerId with success response code-422", () => {
    cy.invalidFarmerId();
  });
   it("invalidFarmerIds with success response code-422", () => {
    cy.invalidFarmerIds();
  });
   it("longFarmerId with success response code-500", () => {
    cy.longFarmerId();
  });
 it("validListSurvey with success response code-200", () => {
    cy.validListSurvey();
  });
 it("withoutListSurvey with success response code-422", () => {
    cy.withoutListSurvey();
  });
 it("invalidListSurvey with success response code-422", () => {
    cy.invalidListSurvey();
  });
 it("invalidSymbol with success response code-422", () => {
    cy.invalidSymbol();
  });
 it("longSurveyFarmerId with success response code-500", () => {
    cy.longSurveyFarmerId();
  });
 it("validSurveyList with success response code-200", () => {
    cy.validSurveyList();
  });
 it("emptyListSurveyFarm with success response code-404", () => {
    cy.emptyListSurveyFarm();
  });
 it("invalidSurveyIdFarm with success response code-500", () => {
    cy.invalidSurveyIdFarm();
  });
 it("invalidTechnicianIdFarm with success response code-500", () => {
    cy.invalidTechnicianIdFarm();
  });
 it("invalidFarmerIdFarm with success response code-500", () => {
    cy.invalidFarmerIdFarm();
  });
 it("invalidSymbolSurveyId with success response code-500", () => {
    cy.invalidSymbolSurveyId();
  });
 it("invalidSymbolTechnicalId with success response code-404", () => {
    cy.invalidSymbolTechnicalId();
  });
 it("invalidSymbolFarmerId with success response code-500", () => {
    cy.invalidSymbolFarmerId();
  });
 it("invalidSurveyFarm with success response code-500", () => {
    cy.invalidSurveyFarm();
  });
 it("LongSurveyFarm with success response code-500", () => {
    cy.LongSurveyFarm();
  });
  });