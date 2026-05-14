import { test, expect } from '@playwright/test';

test('verify home page as rsc', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.locator('nav')).toBeVisible();
  await expect(page.locator('h1, h2')).first().toBeVisible();
  await page.screenshot({ path: '/home/jules/verification/home_rsc.png', fullPage: true });
});
