import { ConflictException, Injectable } from "@nestjs/common";
import { UsersRepository } from "../users/users.repository.js";
import { PasswordHasher } from "@nestjs/authentication";
import type { CreateUser, User } from "../users/users-types.js";

@Injectable()
export class CredentialsService {
    constructor(
        private readonly usersRepo: UsersRepository,
        private readonly passwordHasher: PasswordHasher
    ) {}


    async registerUser(payload: CreateUser): Promise<User> {
        const record = await this.usersRepo.createUser({
            ...payload,
            passwordHash: await this.passwordHasher.hash(payload.passwordHash)
        });

        if (!record) {
            throw new ConflictException("Email already registered.")
        }

        return record
    }


    async verify(email: string, password: string): Promise<User | null> {
        const record = await this.usersRepo.findCredentials(email);
        const valid = await this.passwordHasher.verify(password, record?.passwordHash);
    
        if (!record || !valid) {
            return null
        }

        if (this.passwordHasher.needsRehash(record.passwordHash)) {
            const updatedPasswordHash = await this.passwordHasher.hash(password);
            await this.usersRepo.updatePasswordHash(email, updatedPasswordHash);
        }

        return record.user;
    }

}