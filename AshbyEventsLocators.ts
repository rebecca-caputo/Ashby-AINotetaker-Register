import { Page, Locator } from '@playwright/test';

export class AshbyEventsLocators {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get firstNameInput(): Locator {
        return this.page.locator('input[name="firstName"]');
    }

    get lastNameInput(): Locator {
        return this.page.locator('input[name="lastName"]');

    }
    get emailInput(): Locator {
        return this.page.locator('input[name="email"]');

    }
    get companyInput(): Locator {
        return this.page.locator('input[name="company"]');

    }
    get titleInput(): Locator {
        return this.page.locator('input[name="designation"]');
    }
}
