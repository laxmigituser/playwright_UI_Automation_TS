// import { test, expect } from '../src/fixtures/TestFixtures';
// import { DbConfig } from '../src/services/DBPool';
// import mysql from 'mysql2/promise';

// /**
//  * Example tests showing how to query different databases
//  * You can pass different DB configs to each test
//  */

// test('query from default database (env vars)', async ({ dbConn }) => {
//   const [rows] = await dbConn.query('SELECT 1 AS val');
//   expect((rows as any[])[0].val).toBe(1);
// });

// // Helper to create test with custom DB config
// function testWithDb(name: string, dbConfig: DbConfig, fn: (params: { dbConn: mysql.PoolConnection }) => Promise<void>) {
//   test(name, async ({ dbPool: defaultPool }) => {
//     // Create a custom pool with the provided config
//     const { createPoolFromEnv } = await import('../src/services/DBPool');
//     const customPool = createPoolFromEnv(dbConfig);
    
//     try {
//       const conn = await customPool.getConnection();
//       try {
//         await conn.beginTransaction();
//         await fn({ dbConn: conn });
//         await conn.rollback();
//       } finally {
//         conn.release();
//       }
//     } finally {
//       await customPool.end();
//     }
//   });
// }

// // Example: Query from different database
// testWithDb('query from test_db_staging database', 
//   {
//     host: 'localhost',
//     port: 3306,
//     user: 'test_user',
//     password: 'secret',
//     database: 'test_db_staging', // Different database name
//   },
//   async ({ dbConn }) => {
//     const [rows] = await dbConn.query('SELECT COUNT(*) as cnt FROM users');
//     expect(Number((rows as any[])[0].cnt)).toBeGreaterThanOrEqual(0);
//   }
// );

// // Example: Query from different server
// testWithDb('query from another MySQL server',
//   {
//     host: '192.168.1.100', // Different host
//     port: 3306,
//     user: 'admin',
//     password: 'admin_pass',
//     database: 'production_db',
//   },
//   async ({ dbConn }) => {
//     const [rows] = await dbConn.query('SELECT 1 AS connected');
//     expect((rows as any[])[0].connected).toBe(1);
//   }
// );

// // Example: Standard test using fixture's default pool
// test('iterate over query results', async ({ dbConn }) => {
//   const [rows] = await dbConn.query('SELECT 1 AS id, "test" AS name UNION SELECT 2, "example"');
  
//   interface Result {
//     id: number;
//     name: string;
//   }
  
//   const results = rows as Result[];
//   expect(results.length).toBe(2);
  
//   // Iterate and verify
//   results.forEach(row => {
//     expect(row.id).toBeTruthy();
//     expect(row.name).toBeTruthy();
//   });
// });
