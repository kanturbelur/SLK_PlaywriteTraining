import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it   
let objects = readFileSync('./TestData/DemoWebShop_login.json')
const users = JSON.parse(objects);

for (const [index, record] of users.entries()) {
    test(`OrangeHRM Login : ${index + 1} : ${record.uname}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.getByRole('link', { name: 'Log in' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill(record.uname);
        await page.getByRole('textbox', { name: 'Password:' }).fill(record.Password);
        await page.getByRole('button', { name: 'Log in' }).click();
        if (record.Exp_Result == "Log out")
            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
        else {
            await expect(page.getByRole('link', { name: 'Log out' })).not.toBeVisible();
            await expect(page.locator('//div[@class="validation-summary-errors"]//li')).toHaveText(record.Exp_Result);
        }
    });

} 