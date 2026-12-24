import { Module } from "@nestjs/common";
import { NotesModule } from "./notes/notes.module.js";
import { DatabaseModule } from "./database/database.module.js";
import { ConfigModule } from "@nestjs/config";
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { AllExceptionsFilter } from "./common/filters/all-expceptions.filter.js";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor.js";
import { DtoValidation } from "./common/pipes/dto-validation.pipe.js";

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        DatabaseModule,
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