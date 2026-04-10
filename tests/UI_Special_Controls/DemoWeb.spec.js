import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('radio', { name: 'Male', exact: true }).press('k');
  await page.getByRole('radio', { name: 'Male', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'First name:' }).fill('Kantu11');
  await page.getByRole('textbox', { name: 'First name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Belur1');
  await page.getByRole('textbox', { name: 'Last name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email:' }).fill('kantu12@xyz.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('kant123');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('kant123');
  await page.getByRole('textbox', { name: 'Email:' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Email:' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Email:' }).press('ArrowLeft');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.locator('h1')).toContainText('Register');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('link', { name: 'kantu12@xyz.com' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});