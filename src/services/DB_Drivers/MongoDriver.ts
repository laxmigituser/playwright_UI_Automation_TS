import { MongoClient, Db, Collection } from 'mongodb';
import { DbClientInterface, QueryResult } from '../DbClientInterface';

export class MongoDriver implements DbClientInterface {
  private client: MongoClient;
  private db: Db | null = null;
  private inTransaction = false;

  constructor(config: any) {
    const url = config.url || 
      `mongodb://${config.user}:${config.password}@${config.host}:${config.port}/${config.database}`;
    
    this.client = new MongoClient(url);
  }

  async connect() {
    await this.client.connect();
    this.db = this.client.db();
  }
  async query(collectionName: string, filter?: any): Promise<QueryResult> {
    if (!this.db) throw new Error('MongoDB not connected');
    const collection = this.db.collection(collectionName);
    const rows = await collection.find(filter || {}).toArray();
    return { rows, rowCount: rows.length };
  }

  async execute(collectionName: string, operation: any): Promise<QueryResult> {
    // For MongoDB, use insertOne/updateOne/deleteOne etc
    if (!this.db) throw new Error('MongoDB not connected');
    const collection = this.db.collection(collectionName);
    const result = await collection.insertOne(operation);
    return { rows: [result], rowCount: 1 };
  }

  async beginTransaction(): Promise<void> {
    this.inTransaction = true;
  }

  async rollback(): Promise<void> {
    this.inTransaction = false;
  }
  async commit(): Promise<void> {
    this.inTransaction = false;
  }

  async close(): Promise<void> {
    await this.client.close();
  }
}