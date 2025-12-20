// import { Pool } from 'pg';
import { Pool } from 'pg';
import { DbClientInterface, QueryResult } from '../DbClientInterface';

export class PostgresDriver implements DbClientInterface {
    private client: any = null;
    private pool: Pool;

    constructor(config: any) {
        this.pool = new Pool({
            host: config.host || 'localhost',
            port: config.port || 5432,
            user: config.user || 'postgres',
            password: config.password || '',
            database: config.database || 'test',
            max: config.connectionLimit || 10,
            ssl: config.ssl ? { rejectUnauthorized: false } : undefined,
        });
    }

    async query(sql: string, params?: any[]): Promise<QueryResult> {
        const result = await this.pool.query(sql, params);
        return { rows: result.rows, rowCount: result.rowCount === null ? undefined : result.rowCount };
    }

    async execute(sql: string, params?: any[]): Promise<QueryResult> {
        return this.query(sql, params);
    }

    async beginTransaction(): Promise<void> {
        if (!this.client) {
            this.client = await this.pool.connect();
        }
        await this.client.query('BEGIN');
    }

    async rollback(): Promise<void> {
        if (this.client) {
            await this.client.query('ROLLBACK');
        }
    }

    async commit(): Promise<void> {
        if (this.client) {
            await this.client.query('COMMIT');
        }
    }

    async close(): Promise<void> {
        if (this.client) {
            this.client.release();
        }
        await this.pool.end();
    }
}