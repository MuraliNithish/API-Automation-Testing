declare namespace Cypress {
  interface Chainable {
    createCI(options: {
      payload: Partial<{
        name: string;
        description: string;
        length: number | string;
        isGlobal: boolean | string;
        documentNeeded: boolean | string;
      }>;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    createValidCI(): Chainable<void>;
    existingValidCI(): Chainable<void>;
    emptyStringCI(): Chainable<void>;
    createWithoutName(): Chainable<void>;
    createWithoutDesc(): Chainable<void>;
    createWithoutLength(): Chainable<void>;
    createWithoutIsGlobal(): Chainable<void>;
    createWithoutDocumentNeeded(): Chainable<void>;
    createFalseCI(): Chainable<void>;
    existingFalseCI(): Chainable<void>;
    createInvalidName(): Chainable<void>;
    createInvalidLength(): Chainable<void>;
  }
}
declare namespace Cypress {
  interface Chainable {
    validUserId(options: {
      identifierId: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    validUser(): Chainable<void>;
    invalidId(): Chainable<void>;
    stringUserId(): Chainable<void>;
    negativeUserId(): Chainable<void>;
    nullUserId(): Chainable<void>;
  }
}
declare namespace Cypress {
  interface Chainable {
    validList(options: {
      search: number|string;
      page:number;
      limit:number
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
    validUser(): Chainable<void>;
    invalidUser(): Chainable<void>;
  }
}

declare namespace Cypress {
  interface Chainable {
    deleteValidCI(options: {
      id: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    deleteCI(): Chainable<void>;
    invalidSymbol(): Chainable<void>;
    alreadyDeletedCI(): Chainable<void>;
    invalidCI(): Chainable<void>;
    emptyCI(): Chainable<void>;
  }
}
