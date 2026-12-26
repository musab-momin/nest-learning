import { Public, TokenService } from "@nestjs/authentication";
import { Body, Controller, HttpCode, NotFoundException, Post } from "@nestjs/common";
import { CredentialsService } from "./credentials.service.js";
import { SignUpDto } from "./dto/signup.dto.js";
import { SignInDto } from "./dto/signin.dto.js";
import lodash from "lodash";


const { isNull } = lodash
@Public()
@Controller("auth")
export class AuthController {

    constructor(
        private readonly credentialsService: CredentialsService,
        private readonly tokenService: TokenService
    ){}

    @Post("sign-up")
    async registerUser(@Body() payload: SignUpDto) {
        const user = await this.credentialsService.registerUser({
            name: payload.name,
            email: payload.email,
            passwordHash: payload.password
        });    
        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });    
    }


    @Post("sign-in")
    @HttpCode(200)
    async loginUser(@Body() payload: SignInDto) {
        const user = await this.credentialsService.verify(payload.email, payload.password);
        if (isNull(user)) {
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