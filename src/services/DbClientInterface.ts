export interface QueryResult {
    rows: any[];
    rowCount?: number;
}

export interface DbClientInterface {
    query(sql: string, params?: any[]): Promise<QueryResult>;
    execute(sql: string, params?: any[]): Promise<QueryResult>;
    beginTransaction(): Promise<void>;
    commit(): Promise<void>;
    rollback(): Promise<void>;
    close(): Promise<void>;
}

export type DbType = 'mysql' | 'postgres' | 'mongodb';

export interface Dbconfig {
    type: DbType;
    host?: string;
    port?: number;
    user?: string;
    password?: string;
    database: string;
    connectionLimit?: number;
    ssl?: boolean | 'strict';
    ca?: string; // Path to CA certificate
    url?: string; // Connection URL (for mongo DB)
}