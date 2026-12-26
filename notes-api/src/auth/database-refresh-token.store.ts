import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { AuthenticationStorage, RefreshTokenRecord, RefreshTokenStore, TokenService } from "@nestjs/authentication";
import type { RefreshToken } from "./auth-types.js";
import lodash from "lodash";

const { isNull, isObject } = lodash
@Injectable()
export class DatabaseRefreshToken implements RefreshTokenStore {

    constructor(
        private readonly dbService: DatabaseService,
        storage: AuthenticationStorage
    ){
        storage.registerSource({ refreshTokens: this });
    }
    
    async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
        const result = await this.dbService.query<RefreshToken>(
            "SELECT id, family_id, user_id, created_at, expires_at, used_at, family_expires_at, revoked, claims FROM refresh_tokens WHERE id=$1", 
            [id]
        );

        if (result.rowCount === 0) {
            return undefined
        }

        const token = result.rows[0];
        const normalizedClaims = !isNull(token.claims) && isObject(token.claims) ? token.claims as Record<string, unknown> : undefined

        return {
            id: token.id,
            familyId: token.family_id,
            userId: token.user_id,
            createdAt: token.created_at,
            expiresAt: token.expires_at,
            familyExpiresAt: token.family_expires_at,
            usedAt: token.used_at ?? undefined,
            claims: normalizedClaims,
        };

    }
    
    async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
        await this.dbService.query(
            "INSERT INTO refresh_tokens (id, family_id, user_id, created_at, expires_at, family_expires_at, used_at, claims) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)",
            [record.id, record.familyId, record.userId, record.createdAt, record.expiresAt, record.familyExpiresAt, record.usedAt, record.claims]
        );

        await this.dbService.query(
            "DELETE FROM refresh_tokens WHERE id IN ( SELECT id FROM refresh_tokens WHERE family_expires_at <= $1 ORDER BY id FOR UPDATE)",
            [record.createdAt]
        );
    }

    async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
        const result = await this.dbService.query(
            "UPDATE refresh_tokens SET used_at=$1 WHERE id=$2 AND used_at IS NULL RETURNING id",
            [at, id]
        );
        return result.rowCount === 1;
    }
    
    async revokeRefreshTokenFamily(familyId: string): Promise<void> {
        await this.dbService.query(
            "UPDATE refresh_tokens SET revoked=TRUE WHERE id IN (SELECT id FROM refresh_tokens WHERE family_id=$1 ORDER BY id FOR UPDATE)",
            [familyId]
        );
    }

    async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
        const revoked = await this.dbService.query("SELECT id FROM refresh_tokens WHERE family_id=$1 AND revoked=TRUE LIMIT 1", [familyId]);
        return revoked.rowCount === 1;
    }
   
    async revokeUserRefreshTokens(userId: string): Promise<void> {
        await this.dbService.query(
            "UPDATE refresh_tokens SET revoked=TRUE WHERE id IN (SELECT id FROM refresh_tokens WHERE user_id=$1 ORDER BY id FOR UPDATE)",
            [userId]
        );
    }
}   