import { Public, TokenService } from "@nestjs/authentication";
import { Body, Controller, HttpCode, NotFoundException, Post } from "@nestjs/common";
import { CredentialsService } from "./credentials.service.js";
import { SignUpDto } from "./dto/signup.dto.js";
import { SignInDto } from "./dto/signin.dto.js";
import lodash from "lodash";
import { hours, minutes, SkipThrottle, Throttle } from "@nestjs/throttler";


const { isNull } = lodash
@Public()
@Controller("auth")
export class AuthController {

    constructor(
        private readonly credentialsService: CredentialsService,
        private readonly tokenService: TokenService
    ){}

    @SkipThrottle({ account: true })
    @Throttle({ default: { limit: 10, ttl: hours(1) } })
    @Post("sign-up")
    async registerUser(@Body() payload: SignUpDto) {
        const user = await this.credentialsService.registerUser({
            name: payload.name,
            email: payload.email,
            passwordHash: payload.password
        });    
        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });    
    }


    @Throttle({
        default: { limit: 30, ttl: minutes(15) },
        account: { limit: 5, ttl: minutes(15) },
    })
    @Post("sign-in")
    @HttpCode(200)
    async loginUser(@Body() payload: SignInDto) {
        const user = await this.credentialsService.verify(payload.email, payload.password);
        if (!user) {
            throw new NotFoundException("Invalid user or password");
        }
        return this.tokenService.issue(user?.id, { method: "password", claims: { amr: ["pwd"] } })
    }

    @Post("token/refresh")
    @HttpCode(200)
    async refreshToken(@Body() payload: Record<"refresh_token", string>) {
        return this.tokenService.refresh(payload.refresh_token);
    }

    @Post("token/revoke")
    @HttpCode(204)
    async revokeToken(@Body() payload: Record<"refresh_token", string>) {
        return this.tokenService.revoke(payload.refresh_token);
    }
}