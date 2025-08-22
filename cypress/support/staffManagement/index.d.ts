declare namespace Cypress {
  interface Chainable {
    validOrganization(options: {
      orgId: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    validOrgId(): Chainable<void>;
    invalidOrgId(): Chainable<void>;
    emptyString(): Chainable<void>;
    invalidOrgIdLength(): Chainable<void>;
    invalidSymbol(): Chainable<void>;
    longOrgId(): Chainable<void>;
  }
}