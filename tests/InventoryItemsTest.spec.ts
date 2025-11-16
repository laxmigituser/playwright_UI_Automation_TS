 import { test, expect } from '../src/fixtures/TestFixtures';

 //inventory page ui validation
test('Inventory page ui validation', async ({loginPage, inventoryPage})=>{
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertPageURL('https://www.saucedemo.com/inventory.html');
    await inventoryPage.verifyInventoryPageHeader();
    await inventoryPage.waitForTimeout(3000);
})

test('Validate items displayed in inventory page', async ({loginPage, inventoryPage})=>{
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    expect(await inventoryPage.getItemCardCount()).toBe(6);
    await inventoryPage.waitForTimeout(3000);
})