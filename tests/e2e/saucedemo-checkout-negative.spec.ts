import { test, expect } from '@playwright/test';
import { LoginHelper } from './helpers/loginHelper';

test.describe('SauceDemo Checkout Negative Tests', () => {
  test('NT-SD-CHECKOUT-001: Attempt checkout with empty cart', async ({ page }) => {
    test.setTimeout(60000);
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Go directly to cart (should be empty)
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    // Verify cart is empty
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(0);

    // Checkout button is visible and enabled, but clicking should not proceed
    const checkoutButton = page.locator('#checkout');
    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toBeEnabled();

    // Clicking checkout with empty cart should not navigate
    await checkoutButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  });

  test('NT-SD-CHECKOUT-002: Checkout without First Name', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart and checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    // Leave first name empty, fill others
    await page.locator('#last-name').fill('Mustermann');
    await page.locator('#postal-code').fill('55116');

    // Try to continue
    await page.locator('#continue').click();

    // Should show error
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('First Name is required');
  });

  test('NT-SD-CHECKOUT-003: Checkout without Last Name', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart and checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    // Fill first name and postal code, leave last name empty
    await page.locator('#first-name').fill('Max');
    await page.locator('#postal-code').fill('55116');

    // Try to continue
    await page.locator('#continue').click();

    // Should show error
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Last Name is required');
  });

  test('NT-SD-CHECKOUT-004: Checkout without Postal Code', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart and checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    // Fill first and last name, leave postal code empty
    await page.locator('#first-name').fill('Max');
    await page.locator('#last-name').fill('Mustermann');

    // Try to continue
    await page.locator('#continue').click();

    // Should show error
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Postal Code is required');
  });

  test('NT-SD-CHECKOUT-005: Remove product from cart and attempt checkout', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Remove the product
    await page.locator('.cart_item').locator('button:has-text("Remove")').click();

    // Cart should be empty
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(0);

    // Checkout button is visible and enabled, but clicking should not proceed
    const checkoutButton = page.locator('#checkout');
    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toBeEnabled();

    // Clicking checkout with empty cart should not navigate
    await checkoutButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  });

  test('NT-SD-CHECKOUT-006: Refresh browser during checkout', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart and checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    // Fill form partially
    await page.locator('#first-name').fill('Max');

    // Refresh the page
    await page.reload();

    // Should stay on checkout step one
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });

  test('NT-SD-CHECKOUT-007: Click Cancel during checkout', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Add product to cart
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpackItem.locator('button:has-text("Add to cart")').click();

    // Go to cart and checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    // Click cancel
    await page.locator('#cancel').click();

    // Should return to cart
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });
});