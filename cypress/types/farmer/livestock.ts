export interface liveStockPayload {
 farmerId:number;
 id:number;
}

export interface createLivestockPayload{
     farmerId:number,
        breed:string,
        age:number,
        count:number,
        tags:any,
        vaccinated:string,
        livestockUses:string,
        livestockLookup:string
}