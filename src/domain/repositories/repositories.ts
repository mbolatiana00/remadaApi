import type { NewRequest, Otp, User, Weighed } from "../entities/entities.ts";

export interface UserRepository {
    findEmail(email : string) : Promise<User | null >;
    findById(id : string) : Promise<User | null>;
    findByGoogleId(googleId : string) : Promise<User | null>;
    create(data : Pick<User , "email" | "fullName"> & Partial<Pick<User, "password" | "googleId" | "isVerified">>): Promise<User>
    update(id : string , data: Partial<Pick<User, "password" | "googleId" | "isVerified">> & {lastLogin? : Date}) : Promise<unknown>
}   

export interface AuthRepository {
    saveOtp(userId : string, codeHash : string , expiresAt : Date) : Promise<unknown>;
    findOtp(userId : string) : Promise<Otp | null>;
    failOtp(id : string) : Promise<unknown>;
    useOtp(id : string) : Promise<unknown>;
    saveRefresh(userId : string, tokenHash : string, expiresAt : Date) : Promise<unknown>;
    revokeRefresh(tokenHash : string) : Promise<boolean>;
}

export interface CollectionRepository {
    create(userId: string, reference: string, data: NewRequest): Promise<unknown>;
    listByUser(userId: string): Promise<unknown[]>;
    accept(requestId: string, collectorId: string): Promise<boolean>;
    /** Renvoie les points crédités, ou null si la demande n'est pas à ce collecteur. */
    complete(requestId: string, collectorId: string, items: Weighed[]): Promise<number | null>;
    balance(userId: string): Promise<number>;
  }

