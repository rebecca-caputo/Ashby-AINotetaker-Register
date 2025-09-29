import { Page, Locator } from '@playwright/test';

export class AINotetakerRegisterLocators {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get registerHereButton(): Locator {
        return this.page.locator('[class="c-PJLV c-iSwBqf c-PJLV-gCTusx-spacing-0 c-iSwBqf-jroWjL-align-center"]');
    }
}
