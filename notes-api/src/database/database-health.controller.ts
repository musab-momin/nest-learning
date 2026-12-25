import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { DatabaseService } from "./database.service.js";

@Controller("health")
export class DatabaseHealthController {
    
    constructor(
        private readonly dbService: DatabaseService
    ){}

    @Get("ready") 
    async getDatabaseHealth() {
        try {
            await this.dbService.query("SELECT 1");
            return "connected";
        } catch(err) {
            throw new ServiceUnavailableException('Database unavailable');
        }
    }
}