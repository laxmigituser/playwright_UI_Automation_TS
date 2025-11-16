import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
    public readonly page: Page;

    constructor(page: Page){
        this.page = page;
    }

    //helpers to be used across pages
    async navigateTo(url: string){
        await this.page.goto(url);
    }

    async click(locator: Locator){
        await locator.waitFor({state: 'visible'});
        await locator.click();
    }

    async fillInput(locator: Locator, value: string){
        await locator.waitFor({state: 'visible'});
        await locator.fill(value);
    }

    async assertText(locator: Locator, expectedText: string){
        await locator.waitFor({state: 'visible'});
        const actualText = await locator.textContent();
        expect(actualText).toBe(expectedText);
    }

    async getText(locator: Locator): Promise<string>{
        await locator.waitFor({state: 'visible'});
        return await locator.textContent() || '';
    }

    async assertElementVisible(locator: Locator){
        expect(await locator.isVisible()).toBeTruthy();
    }

    async assertPageURL(expectedURL: string){
        expect(this.page.url()).toBe(expectedURL);
    }

    async assertPageURLNotToBe(unexpectedURL: string){
        expect(this.page.url()).not.toBe(unexpectedURL);
    }

    async waitForTimeout(timeout: number){
        await this.page.waitForTimeout(timeout);
    }
}

/*
This BasePage class serves as a foundational class for all page objects in a Playwright-based test automation framework.
It encapsulates common functionalities such as navigation, clicking elements, filling inputs, and asserting text,
which can be reused across different page classes to promote code reusability and maintainability.
Making the class abstract prevents direct instantiation, ensuring it is only used as a base for other page classes.
*/