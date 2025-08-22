describe("Livestock - API", () => {
  beforeEach(() => {
    cy.apiLogin(); 
  });
  it("validFarmerId with success response code-200", () => {
    cy.validFarmerId();
  });
  it("invalidFarmerId with success response code-422", () => {
    cy.invalidFarmerId();
  });
  it("emptyFarmerId with success response code-422", () => {
    cy.emptyFarmerId();
  });
  it("LongFarmerId with success response code-500", () => {
    cy.LongFarmerId();
  });
  it("emptyString with success response code-422", () => {
    cy.emptyString();
  });
  it("invalidsFarmerId with success response code-422", () => {
    cy.invalidsFarmerId();
  });
  it("invalidLiveStockId with success response code-422", () => {
    cy.invalidLiveStockId();
  });
  it("emptyLiveStockId with success response code-422", () => {
    cy.emptyLiveStockId();
  });
  it("longLiveStockId with success response code-500", () => {
    cy.longLiveStockId();
  });
  it("invalidsLiveStockId with success response code-422", () => {
    cy.invalidsLiveStockId();
  });
  it("createLiveStock with success response code-422", () => {
    cy.createLiveStock();
  });
  it("withoutFarmerId with success response code-422", () => {
    cy.withoutFarmerId();
  });
  it("withoutBreed with success response code-422", () => {
    cy.withoutBreed();
  });
  it("withoutAge with success response code-422", () => {
    cy.withoutAge();
  });
  it("withoutCount with success response code-422", () => {
    cy.withoutCount();
  });
  it("withoutVaccinated with success response code-422", () => {
    cy.withoutVaccinated();
  });
  it("withoutTags with success response code-422", () => {
    cy.withoutTags();
  });
  it("withoutType with success response code-422", () => {
    cy.withoutType();
  });
  it("withoutUsageId with success response code-422", () => {
    cy.withoutUsageId();
  });
  it("withoutQuantity with success response code-422", () => {
    cy.withoutQuantity();
  });
  it("withoutLookUp with success response code-422", () => {
    cy.withoutLookUp();
  });
  it("withoutLookValue with success response code-422", () => {
    cy.withoutLookValue();
  });
  it("withoutLiveStockUsage with success response code-422", () => {
    cy.withoutLiveStockUsage();
  });
  it("invalidBreed with success response code-422", () => {
    cy.invalidBreed();
  });
  it("invalidAge with success response code-422", () => {
    cy.invalidAge();
  });
  it("invalidCount with success response code-422", () => {
    cy.invalidCount();
  });
  it("invalidVaccinated with success response code-422", () => {
    cy.invalidVaccinated();
  });
  it("invalidsLiveStockId with success response code-422", () => {
    cy.invalidsLiveStockId();
  });
  it("invalidFarmerIds with success response code-422", () => {
    cy.invalidFarmerIds();
  });
  it("invalidLookup with success response code-422", () => {
    cy.invalidLookup();
  });
  it("invalidLookupNumber with success response code-422", () => {
    cy.invalidLookupNumber();
  });
  it("invalidLookupValue with success response code-422", () => {
    cy.invalidLookupValue();
  });
  it("invalidLookupValues with success response code-422", () => {
    cy.invalidLookupValues();
  });
  it("invalidUsageId with success response code-500", () => {
    cy.invalidUsageId();
  });
  it("invalidUsageIds with success response code-422", () => {
    cy.invalidUsageIds();
  });
  it("invalidUsageIdLetters with success response code-500", () => {
    cy.invalidUsageIdLetters();
  });
  it("invalidQuantity with success response code-422", () => {
    cy.invalidQuantity();
  });
  it("invalidQuantityLetters with success response code-500", () => {
    cy.invalidQuantityLetters();
  });
  });