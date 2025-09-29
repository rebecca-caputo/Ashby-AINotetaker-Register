import { test } from '@playwright/test';
import { AINotetakerRegisterActions } from '../page-objects/AINotetakerRegisterActions';
import { AshbyEventsActions } from '../page-objects/AshbyEventsActions';

test('AI Notetaker Registration', async ({ page }) => {
    const registerActions = new AINotetakerRegisterActions(page)

    await registerActions.goto()

    const ashbyEventsPage = await registerActions.clickRegisterHere()
    const ashbyEventsActions = new AshbyEventsActions(ashbyEventsPage)

    await ashbyEventsActions.fillFirstName('Rebecca')
    await ashbyEventsActions.fillLastName('Caputo')
    await ashbyEventsActions.fillEmailAddress('rebecca@ashbyhq.com')
    await ashbyEventsActions.fillCompany('Ashby')
    await ashbyEventsActions.fillTitle('Product Support Specialist')   
});
