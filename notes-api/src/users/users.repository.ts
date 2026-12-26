import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { CreateUser, User } from "./users-types.js";
import { normalize } from "../utils/helpers.js";


@Injectable()
export class UsersRepository {

    constructor(
        private readonly dbService: DatabaseService
    ){}

    async createUser(payload: CreateUser) {
        payload.email = normalize(payload.email);
        const result = await this.dbService.query<User>(
            "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING *", 
            [payload.name, payload.email, payload.passwordHash]
        );
        return result.rows[0] ?? null;
    }

    async findById(id: string) {
        const result = await this.dbService.query<User>("SELECT id, name, email, created_at FROM users WHERE id=$1", [id]);
        return result.rows[0]
    }

    async findCredentials(email: string) {
        const result = await this.dbService.query<User & { password_hash: string }>(
            "SELECT id, name, email, password_hash, created_at FROM users WHERE email=$1", 
            [normalize(email)]
        );

        if (result.rowCount === 0) {
            return null
        }

        const { password_hash, ...rest } = result.rows[0] || {};
        
        return {
            user: rest, 
            passwordHash: password_hash
        }
    }

    async updatePasswordHash(email: string, passwordHash: string) {
        const result = await this.dbService.query<User>(
            "UPDATE users SET password_hash=$1 WHERE email=$2",
            [passwordHash, normalize(email)]
        )
        return result.rows[0] ?? "Password has been updated"
    }
}