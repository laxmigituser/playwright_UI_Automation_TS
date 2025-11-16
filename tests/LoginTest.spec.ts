import { test, expect } from '../src/fixtures/TestFixtures';
import { DataProvider } from '../src/utils/DataProvider';
// const loginData = DataProvider.loadJSON('logindata.json');
const logInDetails = DataProvider.loadCSV('logincredentials.csv');

for (const data of logInDetails) {
test(`Login with valid credentials - ${data.username}`, async ({loginPage})=>{
    await loginPage.navigateToLoginPage();
    await loginPage.login(data.username, data.password);
    await loginPage.assertPageURL('https://www.saucedemo.com/inventory.html');
    await loginPage.waitForTimeout(1000);
})
}

/* Here custom fixtures from TestFixtures.ts are used to access the LoginPage page object model.
Still underlying fixture (page) is accessible if needed. */
test('Login with Invalid credentials', async ({loginPage, page})=>{
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce01');
    await loginPage.assertPageURLNotToBe('https://www.saucedemo.com/inventory.html');
    const errorText =  await loginPage.getLoginErrorText();
    await loginPage.assertText(loginPage['loginErrorText'], 'Epic sadface: Username and password do not match any user in this service');
    await loginPage.waitForTimeout(3000);
})
