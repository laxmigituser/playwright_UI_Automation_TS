import { DbClientInterface, Dbconfig, DbType } from '../services/DbClientInterface';
import { MySqlDriver } from './DB_Drivers/MySqlDriver';
import { PostgresDriver } from './DB_Drivers/PostgresDriver';
import { MongoDriver } from './DB_Drivers/MongoDriver';


export function createDbClient(config?: Dbconfig): DbClientInterface {
  const envConfig = {
    type: (process.env.DB_TYPE || 'mysql') as DbType,
    host: process.env.MYSQL_HOST || 'localhost',
    port: Number(process.env.MYSQL_PORT || '3306'),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || 'root',
    database: process.env.MYSQL_DATABASE || 'test',
    connectionLimit: Number(process.env.MYSQL_CONNECTION_LIMIT || '10'),
    ssl: process.env.DB_SSL === 'true',
    url: process.env.DB_URL,
  };
  const finalConfig = { ...envConfig, ...config };

  switch (finalConfig.type) {
    case 'mysql':
      return new MySqlDriver(finalConfig);
    case 'postgres':
      return new PostgresDriver(finalConfig);
    case 'mongodb':
      return new MongoDriver(finalConfig);
    default:
      throw new Error(`Unsupported database type: ${finalConfig.type}`);
  }
}

export type { Dbconfig, DbClientInterface };
export { DbType };