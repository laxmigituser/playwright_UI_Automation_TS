import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import { createDbClient, DbClientInterface, Dbconfig } from '../services/DBPool';
import { ApiClient } from '../utils/ApiClient';


export const test = base.extend<{
    loginPage: LoginPage;
    inventoryPage: InventoryPage;

    //DB connection fixture 
    dbClient: DbClientInterface;

    //APi
    apiClient:ApiClient;
}>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({page}, use) => {
        await use(new InventoryPage(page));
    },

    //DB connection fixture implementation
    dbClient: async ({}, use) => {
        const dbClient = createDbClient();
        await use(dbClient);
        await dbClient.close();
    },

    //API
    apiClient: async ({}, use) => {
        const apiClient = new ApiClient();
        await apiClient.init(process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com');
        await use(apiClient);
    }

});

export const expect = test.expect;

/*
    This file defines custom test fixtures for Playwright tests.
    It extends the base test with page object models for the LoginPage and InventoryPage,
    allowing tests to easily access these pages.
*/