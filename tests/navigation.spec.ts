import { test, expect } from '@playwright/test';

test('navigate to the home page', async ({ page }) => {
    await page.goto('http://localhost:5173/');

    await expect(page.getByRole('heading', { level: 1 }))
        .toHaveText('Welcome to my portfolio!');
});