import { UserAPI } from '../src/api/UserAPI';
import { test, expect } from '../src/fixtures/TestFixtures';
import { createDbClient } from '../src/services/DBPool';
import { ApiClient } from '../src/utils/ApiClient';

//inventory page ui validation
test('@smoke @sanity Inventory page ui validation', async ({ loginPage, inventoryPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.assertPageURL('https://www.saucedemo.com/inventory.html');
  await inventoryPage.verifyInventoryPageHeader();
  await inventoryPage.waitForTimeout(3000);

  const mysqlClient = createDbClient({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'user_service'
  })
  const result = await mysqlClient.query('SELECT * FROM micro_user');
  const rows = result.rows || result.rows[0] || result; // Adjust based on your DB client
  console.log('DB Query Result - user_table rows count: ' + result.rows.length);
  for (const row of rows) {
    console.log(`User ID: ${row.userId}, about: ${row.about}, email: ${row.email} , name: ${row.name}`);
  }

})
interface category {
  category_id: number;
  description: string;
  title: string;
}
test('@regression @sanity Validate items displayed in inventory page', async ({ loginPage, inventoryPage, apiClient, page }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');
  expect(await inventoryPage.getItemCardCount()).toBe(6);

  //Db
  const mysqlClient = createDbClient(
    // {
    // type: 'mysql',
    // host: 'localhost',
    // port: 3306,
    // user: 'root',
    // password: 'root',
    // database: 'demodb2'
  // }
)
  const result = await mysqlClient.query('SELECT * FROM category_table');
  const rows = result.rows || result.rows[0] || result; // Adjust based on your DB client
  //type safety using interface
  const categories: category[] = rows as category[];
  for (const category of categories) {
    console.log(`(Interface) Category ID: ${category.category_id}, Description: ${category.description}, title: ${category.title}`);
  }
  await inventoryPage.waitForTimeout(3000);
  /* //Test with Postgres
  test('query Postgres', async ({ dbClient: _ }) => {
    const pgClient = createDbClient({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      user: 'postgres',
      database: 'testdb'
    });
    
    const result = await pgClient.query('SELECT 1 AS val');
    expect(result.rows[0].val).toBe(1);
    await pgClient.close();
  });
  
  // Test with MongoDB
  test('query MongoDB', async ({ dbClient: _ }) => {
    const mongoClient = createDbClient({
      type: 'mongodb',
      url: 'mongodb://localhost:27017/testdb'
    });
    const result = await mongoClient.query('users', { active: true });
    expect(result.rowCount).toBeGreaterThanOrEqual(0);
    await mongoClient.close();
  }); */


//api
  // const token = await page.evaluate(() => localStorage.getItem('authToken'));
  // apiClient.init(process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com', {
  //     'Authorization': `Bearer ${token}`
  // });
  const users = new UserAPI(apiClient);
  const user = await users.getUser(1);

  console.log(user);
  console.log('User Name from API: ' + user.body);

  interface User {
  userId: number,
  id: number,
  title: string,
  body: string
}
  //object deserialization using interface
  const res = user as User;
  console.log('User ID from API (interface): ' + res.id);
  console.log('User Title from API (interface): ' + res.title);
  console.log('User Body from API (interface): ' + res.body);
  console.log('User UserID from API (interface): ' + res.userId);

  // Intercept network request to the posts endpoint and return an authenticated response
  // Best practice: register the route before the page action that triggers the request.
  // const token = await page.evaluate(() => localStorage.getItem('authToken'));
  // apiClient.init(process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com', {
  //     'Authorization': `Bearer ${token}`
  // });
  // await page.route('**/posts/1', async (route) => {
  //   const request = route.request();
  //   const headers = request.headers();

  //   // Optional: enforce that the page request includes an Authorization header
  //   if (!headers['authorization']) {
  //     // Return 401 so the page logic sees an unauthorized response
  //     return route.fulfill({ status: 401, contentType: 'text/plain', body: 'Unauthorized' });
  //   }

  //   // Use the authenticated `apiClient` to fetch the real data from the backend (or a test double)
  //   // This assumes `apiClient` has been initialized with the correct baseURL and Authorization header.
  //   const apiResponse = await apiClient.get('/posts/1');
  //   const status = apiResponse.status();
  //   const jsonBody = await apiResponse.json();

  //   return route.fulfill({
  //     status,
  //     contentType: 'application/json',
  //     body: JSON.stringify(jsonBody),
  //   });
  // });

})

