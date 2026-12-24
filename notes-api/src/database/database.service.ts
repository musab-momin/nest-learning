import { Injectable } from "@nestjs/common";
import { Pool, PoolClient, QueryResultRow } from 'pg';


@Injectable()
export class DatabaseService {
    private readonly pool = new Pool({
        connectionString: process.env.DATABASE_URL
    });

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