import { CurrentUser } from "@nestjs/authentication";
import { Controller, Get } from "@nestjs/common";
import type { User } from "./users-types.js";

@Controller("me")
export class Me {

    @Get() 
    getMe(@CurrentUser() user: User) {
        return user;
    }
}