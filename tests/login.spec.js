import { test, expect } from '@playwright/test';

test('login to contact list', async ({ page }) => {
  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.locator('#email').fill('akshaybokade007@gmail.com');
  await page.locator('#password').fill('Admin@123');
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);
  await expect(page.locator('h1')).toHaveText('Contact List');
});