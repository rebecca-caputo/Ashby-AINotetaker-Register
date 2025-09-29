import { Page, expect } from '@playwright/test';
import { AshbyEventsLocators } from './AshbyEventsLocators';

export class AshbyEventsActions {
    readonly page: Page;
    readonly locators: AshbyEventsLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new AshbyEventsLocators(page);
    }

    async fillFirstName(firstName: string) {
        await this.locators.firstNameInput.fill(firstName);
        await expect(this.locators.firstNameInput).toHaveValue(firstName)
    }

    async fillLastName(lastName: string) {
        await this.locators.lastNameInput.fill(lastName)
        await expect(this.locators.lastNameInput).toHaveValue(lastName)
    }

    async fillEmailAddress(email: string) {
        await this.locators.emailInput.fill(email)
        await expect(this.locators.emailInput).toHaveValue(email)
    }

    async fillCompany(company: string) {
        await this.locators.companyInput.fill(company)
        await expect(this.locators.companyInput).toHaveValue(company)
    }

    async fillTitle(title: string) {
        await this.locators.titleInput.fill(title)
        await expect(this.locators.titleInput).toHaveValue(title)
    }
}
