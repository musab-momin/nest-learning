import { Global, Module } from "@nestjs/common";
import { DatabaseService } from "./database.service.js";
import { MigrationsService } from "./migrations.service.js";
import { DatabaseHealthController } from "./database-health.controller.js";

@Global()
@Module({
    providers: [DatabaseService, MigrationsService],
    controllers: [DatabaseHealthController],
    exports: [DatabaseService]
})
export class DatabaseModule{}