declare namespace Cypress {
  interface Chainable {
    liveStock(options: {
      farmerId: number;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;
    validFarmerId(): Chainable<void>;
    invalidFarmerId(): Chainable<void>;
    emptyFarmerId(): Chainable<void>;
    LongFarmerId(): Chainable<void>;
    emptyString(): Chainable<void>;
    invalidsFarmerId(): Chainable<void>;
    validLiveStockId(): Chainable<void>;
    invalidLiveStockId(): Chainable<void>;
    emptyLiveStockId(): Chainable<void>;
    longLiveStockId(): Chainable<void>;
    invalidsLiveStockId(): Chainable<void>;
  }
}
declare namespace Cypress {
  interface Chainable {
    createLivestock(options: {
      payload: Partial<{
        farmerId:number,
        breed:string,
        age:number,
        count:number,
        tags:any,
        vaccinated:string,
        livestockUses:string,
        livestockLookup:string
      }>;
      expectedStatus?: number;
    }): Chainable<Cypress.Response<any>>;

    createLiveStock(): Chainable<void>;
    withoutFarmerId(): Chainable<void>;
    withoutBreed(): Chainable<void>;
    withoutAge(): Chainable<void>;
    withoutCount(): Chainable<void>;
    withoutVaccinated(): Chainable<void>;
    withoutTags(): Chainable<void>;
    withoutType(): Chainable<void>;
    withoutUsageId(): Chainable<void>;
    withoutQuantity(): Chainable<void>;
    withoutLookUp(): Chainable<void>;
    withoutLookValue(): Chainable<void>;
    withoutLiveStockUsage(): Chainable<void>;
    invalidBreed(): Chainable<void>;
    invalidAge(): Chainable<void>;
    invalidCount(): Chainable<void>;
    invalidVaccinated(): Chainable<void>;
    invalidFarmerIds(): Chainable<void>;
    invalidLookup(): Chainable<void>;
    invalidLookupNumber(): Chainable<void>;
    invalidLookupValue(): Chainable<void>;
    invalidLookupValues(): Chainable<void>;
    invalidUsageId(): Chainable<void>;
    invalidUsageIds(): Chainable<void>;
    invalidUsageIdLetters(): Chainable<void>;
    invalidQuantity(): Chainable<void>;
    invalidQuantityLetters(): Chainable<void>;
   
  }
}