declare namespace Cypress {
  interface Chainable {
 validList(options: {
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
  }
}

declare namespace Cypress {
  interface Chainable {
    Grievance(options: {
      payload: Partial<{
        actionTaken: string;
        id: number | string;
      }>;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    validGrievance(): Chainable<void>;
    invalidGrievance(): Chainable<void>;
    withoutActionTaken(): Chainable<void>;
    withoutId(): Chainable<void>;
    invalidId(): Chainable<void>;
    invalidIdString(): Chainable<void>;
  }
}
