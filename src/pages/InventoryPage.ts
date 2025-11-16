import {Locator, Page, expect} from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage{

    //header elements
    private readonly page_header_label: Locator;
    private readonly page_header_cartIcon: Locator;
    private readonly page_header_menuButton: Locator;
    private readonly itemCards: Locator;

    constructor(page: Page){
        super(page);
        this.page_header_label = page.locator('div.app_logo');
        this.page_header_cartIcon = page.locator('a.shopping_cart_link');
        this.page_header_menuButton = page.locator('button#react-burger-menu-btn');
        this.itemCards = page.locator('div.inventory_item');
    }

    async verifyInventoryPageHeader(){
        this.assertElementVisible(this.page_header_label);
        this.assertElementVisible(this.page_header_cartIcon);
        this.assertElementVisible(this.page_header_menuButton);
    }

    async getItemCardCount(): Promise<number>{
        return await this.itemCards.count();
    }
}