import { Module } from "@nestjs/common";
import { NotesModule } from "./notes/notes.module.js";
import { DatabaseModule } from "./database/database.module.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { AllExceptionsFilter } from "./common/filters/all-expceptions.filter.js";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor.js";
import { DtoValidation } from "./common/pipes/dto-validation.pipe.js";
import { validateEnv } from "./utils/helpers.js";
import { UsersModule } from "./users/users.module.js";
import { AuthModule } from "./auth/auth.module.js";
import { AuthenticationModule } from "@nestjs/authentication";

@Module({
    imports: [
        ConfigModule.forRoot({ 
            isGlobal: true,
            validate: validateEnv
        }),
        AuthenticationModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config) => ({
                accessToken: {
                    key: config.get("JWT_SECRET", { infer: true }),
                    issuer: 'notes-api',
                    audience: "notes-api",
                    ttl: "15m"
                },
                refreshToken: {
                    ttl: "30d",
                    absoluteTtl: "90d"
                }
            })
        }),
        DatabaseModule,
        AuthModule,
        UsersModule,
        NotesModule
    ],
    providers: [
        {
            provide: APP_FILTER,
            useClass: AllExceptionsFilter
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: ResponseInterceptor
        },
        {
            provide: APP_PIPE,
            useClass: DtoValidation
        }
    ]
})
export class AppModule{}