import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../users/users.repository.js";
import type { User } from "../users/users-types.js";
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
    
    constructor(
        private readonly usersRepository: UsersRepository,
        registry: AuthenticationRegistry
    ){
        super({ realm: "notes" });
        registry.registerProvider(this);
    }

    protected validate(claims: JwtClaims): User | Promise<User | null | undefined> | null | undefined {
        return claims?.sub ? this.usersRepository.findById(claims?.sub) : null
    }

}