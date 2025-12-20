import mysql from 'mysql2/promise';
import { DbClientInterface, QueryResult } from '../DbClientInterface';
import fs from 'fs';

export class MySqlDriver implements DbClientInterface {
    private connection: mysql.PoolConnection | null = null;
    private pool: mysql.Pool;

    constructor(config: any) {
        const poolOptions: any = {
            host: config.host || 'localhost',
            port: config.port || 3306,
            user: config.user || 'root',
            password: config.password || '',
            database: config.database || 'test',
            waitForConnections: true,
            connectionLimit: config.connectionLimit || 10,
            queueLimit: 0,
        };

        if (config.ssl) {
            if (config.ca && fs.existsSync(config.ca)) {
                poolOptions.ssl = { ca: fs.readFileSync(config.ca, 'utf8') };
            } else {
                poolOptions.ssl = 'strict';
            }
        }
        this.pool = mysql.createPool(poolOptions);
    }

    async query(sql: string, params?: any[]): Promise<QueryResult> {
        const [rows] = await this.pool.query(sql, params);
        return { rows: rows as any[] };
    }

    async execute(sql: string, params?: any[]): Promise<QueryResult> {
        const [rows] = await this.pool.execute(sql, params);
        return { rows: rows as any[] };
    }

    async beginTransaction(): Promise<void> {
        if (!this.connection) {
            this.connection = await this.pool.getConnection();
        }
        await this.connection.beginTransaction();
    }

    async rollback(): Promise<void> {
        if (this.connection) {
            await this.connection.rollback();
        }
    }

    async commit(): Promise<void> {
        if (this.connection) {
            await this.connection.commit();
        }
    }
    async close(): Promise<void> {
        if (this.connection) {
            this.connection.release();
        }
        await this.pool.end();
    }
}