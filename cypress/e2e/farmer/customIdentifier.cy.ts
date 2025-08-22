describe("Customer Identifier - Create API Test Suite", () => {
  beforeEach(() => {
    cy.apiLogin(); 
  });

  it("should create a valid CI successfully", () => {
    cy.createValidCI();
  });

  it("should return 409 for existing valid CI", () => {
    cy.existingValidCI();
  });

  it("should fail with empty string payload - 422", () => {
    cy.emptyStringCI();
  });

  it("should fail without name - 422", () => {
    cy.createWithoutName();
  });

  it("should fail without description - 422", () => {
    cy.createWithoutDesc();
  });

  it("should fail without length - 422", () => {
    cy.createWithoutLength();
  });

  it("should fail without isGlobal - 422", () => {
    cy.createWithoutIsGlobal();
  });

  it("should fail without documentNeeded - 422", () => {
    cy.createWithoutDocumentNeeded();
  });

  it("should create CI with false values - 200", () => {
    cy.createFalseCI();
  });

  it("should fail when existing false CI is reused - 409", () => {
    cy.existingFalseCI();
  });

  it("should return 500 for invalid name (exceeds limit)", () => {
    cy.createInvalidName();
  });

  it("should fail with invalid length - 422", () => {
    cy.createInvalidLength();
  });
  it("should fail with invalid length - 200", () => {
    cy.validUser();
  });
  it("should fail with invalid length - 422", () => {
    cy.invalidId();
  });
});
