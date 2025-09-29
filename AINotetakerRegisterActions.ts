import { Page } from '@playwright/test';
import { AINotetakerRegisterLocators } from './AINotetakerRegisterLocators';

export class AINotetakerRegisterActions {
    readonly page: Page;
    readonly locators: AINotetakerRegisterLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new AINotetakerRegisterLocators(page);
    }

    async goto() {
        await this.page.goto('http://ashbyhq.com');
    }
    
    // webpage redirect which opens new browser window for redirect URL
    async clickRegisterHere(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.locators.registerHereButton.click()
        ]);
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }
}
