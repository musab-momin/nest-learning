import { Module } from "@nestjs/common";
import { Me } from "./me.controller.js";
import { UsersRepository } from "./users.repository.js";

@Module({
    controllers: [Me],
    providers: [UsersRepository],
    exports: [UsersRepository]
})
export class UsersModule {

}