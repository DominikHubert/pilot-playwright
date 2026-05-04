import { test, expect } from '@playwright/test';
import { LoginHelper } from './helpers/loginHelper';

test.describe('SauceDemo Checkout Tests', () => {
  test('TC-SD-CHECKOUT-001: Purchase Sauce Labs Backpack and complete checkout', async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
    await loginHelper.verifyLoggedIn();

    // Step 1: Verify user is on inventory page
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Step 2: Find Sauce Labs Backpack
    const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await expect(backpackItem).toBeVisible();
    await expect(backpackItem.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    await expect(backpackItem.locator('.inventory_item_desc')).toBeVisible();
    await expect(backpackItem.locator('.inventory_item_price')).toBeVisible();
    const addToCartButton = backpackItem.locator('button:has-text("Add to cart")');
    await expect(addToCartButton).toBeVisible();

    // Step 3: Add to cart
    await addToCartButton.click();
    const removeButton = backpackItem.locator('button:has-text("Remove")');
    await expect(removeButton).toBeVisible();

    // Step 4: Check cart badge
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    // Step 5: Click cart icon
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    // Step 6: Verify cart contents
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(1);
    await expect(cartItems.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // Step 7: Verify product details in cart
    await expect(cartItems.locator('.inventory_item_name')).toBeVisible();
    await expect(cartItems.locator('.cart_quantity')).toHaveText('1');
    await expect(cartItems.locator('.inventory_item_desc')).toBeVisible();
    await expect(cartItems.locator('.inventory_item_price')).toBeVisible();

    // Step 8: Verify checkout button
    const checkoutButton = page.locator('#checkout');
    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toBeEnabled();

    // Step 9: Click checkout
    await checkoutButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

    // Step 10: Fill first name
    await page.locator('#first-name').fill('Max');
    await expect(page.locator('#first-name')).toHaveValue('Max');

    // Step 11: Fill last name
    await page.locator('#last-name').fill('Mustermann');
    await expect(page.locator('#last-name')).toHaveValue('Mustermann');

    // Step 12: Fill postal code
    await page.locator('#postal-code').fill('55116');
    await expect(page.locator('#postal-code')).toHaveValue('55116');

    // Step 13: Click continue
    await page.locator('#continue').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

    // Step 14: Verify item in checkout overview
    const checkoutItem = page.locator('.cart_item');
    await expect(checkoutItem.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // Step 15: Verify pricing
    await expect(page.locator('.summary_subtotal_label')).toBeVisible();
    await expect(page.locator('.summary_tax_label')).toBeVisible();
    await expect(page.locator('.summary_total_label')).toBeVisible();

    // Step 16: Verify finish button
    const finishButton = page.locator('#finish');
    await expect(finishButton).toBeVisible();
    await expect(finishButton).toBeEnabled();

    // Step 17: Click finish
    await finishButton.click();

    // Step 18: Verify completion page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(page.getByText('Thank you for your order!')).toBeVisible();

    // Step 19: Verify back home button
    const backHomeButton = page.locator('#back-to-products');
    await expect(backHomeButton).toBeVisible();

    // Step 20: Click back home
    await backHomeButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });
});