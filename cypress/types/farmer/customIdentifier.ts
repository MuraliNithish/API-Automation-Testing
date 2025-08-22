export interface CIPayload {
  name: string;
  description: string;
  length: number | string;
  isGlobal: boolean | string;
  documentNeeded: boolean | string;
}
export interface validUserId{
  validUserId: number;
  invalidId:string|number;
    stringUserId: string|number;
    negativeUserId: string|number;
    nullUserId: string|number;
}

export interface Pagination {
  page:number;
  search:number|string;
  limit:number;
}
export interface Delete {
  Id:number;
}
