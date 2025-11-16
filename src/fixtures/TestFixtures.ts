import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';


export const test = base.extend<{
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
}>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({page}, use) => {
        await use(new InventoryPage(page));
    }
});

export const expect = test.expect;

/*
    This file defines custom test fixtures for Playwright tests.
    It extends the base test with page object models for the LoginPage and InventoryPage,
    allowing tests to easily access these pages.
*/