import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { ProductsModule } from "./products/products.module.js";
import { APP_FILTER, APP_PIPE } from "@nestjs/core";
import { DuplicateKeyFilter } from "./common/duplicate-key.filter.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Env, envSchema } from "./config.js";
import { MongooseModule } from "@nestjs/mongoose";

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
        MongooseModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService<Env, true>) => ({
                uri: config.get('MONGODB_URI', { infer: true }),
                // How long a query waits for a reachable server before it fails (the driver's default is 30s).
                serverSelectionTimeoutMS: 5_000,
                // Builds the schemas' indexes at startup. Production builds them in a release step instead.
                autoIndex: config.get('NODE_ENV', { infer: true }) !== 'production',
                // Every model waits for its collection and indexes before it's injected.
                waitForModelInit: true,
            }),
        }),
        ProductsModule,
    ],
    providers: [
        { 
            provide: APP_PIPE, 
            useClass: StandardSchemaValidationPipe 
        },
        {
            provide: APP_FILTER,
            useClass: DuplicateKeyFilter
        }
    ]
})
export class AppModule{}