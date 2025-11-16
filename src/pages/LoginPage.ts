import {Locator, Page, expect} from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{

    private readonly pageHeaderLabel: Locator
    private readonly usernameInput: Locator
    private readonly passwordInput: Locator
    private readonly loginButton: Locator
    private readonly loginErrorText: Locator;

    constructor(page: Page){
        super(page);
        this.pageHeaderLabel = page.locator('div.login_logo');
        this.usernameInput = page.locator('input#user-name');
        this.passwordInput = page.locator('input#password');
        this.loginButton = page.locator('input#login-button');
        this.loginErrorText = page.locator("//h3[@data-test = 'error']");
    }

    async navigateToLoginPage(){
        await this.navigateTo('https://www.saucedemo.com/');
    }

    async login(username: string, password: string){
        await this.fillInput(this.usernameInput, username);
        await this.fillInput(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    async getLoginErrorText(): Promise<string>{
        return await this.getText(this.loginErrorText);
    }
}