import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
import { DatabaseService } from "./database.service.js";

import { readdir, readFile } from 'node:fs/promises';
import { join } from "node:path";

@Injectable()
export class MigrationsService implements OnApplicationBootstrap {
    
    constructor(
        private readonly dbService: DatabaseService
    ){}

    async onApplicationBootstrap() {
        await this.applyPendingMigrations();
    }

    createMigrationTable() {
        return this.dbService.query("CREATE TABLE IF NOT EXISTS schema_migrations( migration_name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ DEFAULT NOW() )");
    }

    async getAppliedMigrations() {
        let migrationsList  = await this.dbService.query("SELECT schema_migrations.migration_name FROM schema_migrations");
        
        return migrationsList.rows.map(row => row.migration_name);
    }

    async getPendingMigrations() {
        const appliedMigrations = await this.getAppliedMigrations();

        const folderPath = join(process.cwd(), 'migrations');
        const entries = (await readdir(folderPath, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
        const sqlFiles = entries.filter((file) => file.isFile() && file.name.endsWith(".sql")).map((file) => file.name);

        const pendingMigrations = sqlFiles.filter((fileName) => !appliedMigrations.includes(fileName));

        return pendingMigrations;
    }

    async applyPendingMigrations() {
        await this.createMigrationTable();
        const pendingMigrationsList = await this.getPendingMigrations();
        
        for (let fileName of pendingMigrationsList) {
            const sql = await readFile(join(process.cwd(), 'migrations', fileName), "utf-8");
            await this.dbService.useTransaction(async (client) => {
                await client.query(sql);
                await client.query("INSERT INTO schema_migrations (migration_name) VALUES ($1)", [fileName]);
            })
        }
        
        return true;
    }
}