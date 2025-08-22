describe("Staff-Management - API Test Suite", () => {
  beforeEach(() => {
    cy.apiLogin(); 
  });

   it("valid Organization with success response code-200", () => {
    cy.validOrgId();
  });
   it("invalidOrgId Organization with success response code-422", () => {
    cy.invalidOrgId();
  });
   it("emptyString Organization with success response code-422", () => {
    cy.emptyString();
  });
   it("invalidOrgIdLength Organization with success response code-404", () => {
    cy.invalidOrgIdLength();
  });
   it("invalidSymbol Organization with success response code-422", () => {
    cy.invalidSymbol();
  });
   it("longOrgId Organization with success response code-500", () => {
    cy.longOrgId();
  });
  });