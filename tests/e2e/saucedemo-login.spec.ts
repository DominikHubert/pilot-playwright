import { test, expect } from '@playwright/test';

test.describe('SauceDemo Login Tests', () => {
  test('TC-SD-LOGIN-001: Successful login with standard user', async ({ page }) => {
    // Step 1-2: Open browser and navigate to login page
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });

    // Step 3: Verify username field is visible
    const usernameField = page.locator('#user-name');
    await expect(usernameField).toBeVisible();
    await expect(usernameField).toBeEditable();

    // Step 4: Verify password field is visible
    const passwordField = page.locator('#password');
    await expect(passwordField).toBeVisible();
    await expect(passwordField).toBeEditable();
    // Note: Password masking is handled by browser input type

    // Step 5: Verify login button is visible
    const loginButton = page.locator('#login-button');
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();

    // Step 6: Enter username
    await usernameField.fill('standard_user');
    await expect(usernameField).toHaveValue('standard_user');

    // Step 7: Enter password
    await passwordField.fill('secret_sauce');
    // Password is masked, so we can't verify the displayed value

    // Step 8: Click login button
    await loginButton.click();

    // Step 9: Verify redirection to inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Step 10: Verify products are visible
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    // Step 11: Verify shopping cart button is visible
    const cartButton = page.locator('.shopping_cart_link');
    await expect(cartButton).toBeVisible();

    // Step 12: Verify no error message is displayed
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).not.toBeVisible();

    // Step 13: Test can be ended (browser close handled by Playwright)
  });
});