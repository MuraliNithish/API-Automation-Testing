declare namespace Cypress {
  interface Chainable {
    surveyDetailsList(options: {
      farmerId: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
    validSurveyList(): Chainable<void>;
    withoutFarmerId(): Chainable<void>;
    invalidFarmerId(): Chainable<void>;
    invalidFarmerIds(): Chainable<void>;
    longFarmerId(): Chainable<void>;
  }
}
declare namespace Cypress {
  interface Chainable {
    surveyStatus(options: {
      farmerId: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
       validListSurvey(): Chainable<void>;
       withoutListSurvey(): Chainable<void>;
       invalidListSurvey(): Chainable<void>;
       invalidSymbol(): Chainable<void>;
       longSurveyFarmerId(): Chainable<void>;
  }
  
}
declare namespace Cypress {
  interface Chainable {
    surveyFarmerList(options: {
      surveyId: number;
      technicianId: number;
      farmerId:number;
      cropId:number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
       validFarmList(): Chainable<void>;  
       emptyListSurveyFarm(): Chainable<void>;  
       invalidSurveyIdFarm(): Chainable<void>;  
       invalidTechnicianIdFarm(): Chainable<void>;  
       invalidFarmerIdFarm(): Chainable<void>;  
       invalidSymbolSurveyId(): Chainable<void>;  
       invalidSymbolTechnicalId(): Chainable<void>;  
       invalidSymbolFarmerId(): Chainable<void>;  
       invalidSurveyFarm(): Chainable<void>;  
       LongSurveyFarm(): Chainable<void>;  
  }
}