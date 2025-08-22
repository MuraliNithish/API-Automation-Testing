describe("Grievance API tests", () => {
      beforeEach(() => {
    cy.apiLogin(); 
  });
  // it("should return 200 status for valid request", () => {
  //   cy.validList();
  // });
  it("should return 200 status for valid grievance", () => {
    cy.validGrievance();
  });

  it("should return 422 status for invalid grievance", () => {
    cy.invalidGrievance();
  });

  it("should return 422 when actionTaken is missing", () => {
    cy.withoutActionTaken();
  });

  it("should return 422 when id is missing", () => {
    cy.withoutId();
  });

  it("should return 422 for invalid numeric id", () => {
    cy.invalidId();
  });

  it("should return 422 for invalid string id", () => {
    cy.invalidIdString();
  });
});
