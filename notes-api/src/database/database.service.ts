import { Injectable, Logger, OnApplicationShutdown } from "@nestjs/common";
import { Pool, PoolClient, QueryResultRow } from 'pg';


@Injectable()
export class DatabaseService implements OnApplicationShutdown {
    private readonly pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        max: 10,
        idleTimeoutMillis: 10_000,
        connectionTimeoutMillis: 5_000
    });
    private readonly logger = new Logger(DatabaseService.name);


    constructor() {
        this.pool.on('error', (err) => this.logger.error('Unexpected database connection error', err.stack))
    }

    onApplicationShutdown(signal?: string) {
        this.pool.end();
    }

    query<T extends QueryResultRow = any>(sql: string, params: unknown[] = []) {
        return this.pool.query<T>(sql, params)
    }

    async useTransaction(cb: (client: PoolClient) => Promise<void>) {
        const client = await this.pool.connect();

        try {
            await client.query("BEGIN");
            
            // Transaction operations
            await cb(client);

            await client.query("COMMIT");


        } catch(err: any) {
            await client.query('ROLLBACK');
            throw err;
        } finally {
            client.release();
        }
    }
}