# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\saucedemo-checkout-negative.spec.ts >> SauceDemo Checkout Negative Tests >> NT-SD-CHECKOUT-001: Attempt checkout with empty cart
- Location: tests\e2e\saucedemo-checkout-negative.spec.ts:5:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/cart.html"
Received: "https://www.saucedemo.com/checkout-step-one.html"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    9 × unexpected value "https://www.saucedemo.com/checkout-step-one.html"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
      - generic [ref=e15]: "Checkout: Your Information"
    - generic [ref=e18]:
      - generic [ref=e19]:
        - textbox "First Name" [ref=e21]
        - textbox "Last Name" [ref=e23]
        - textbox "Zip/Postal Code" [ref=e25]
      - generic [ref=e27]:
        - button "Go back Cancel" [ref=e28] [cursor=pointer]:
          - img "Go back" [ref=e29]
          - text: Cancel
        - button "Continue" [ref=e30] [cursor=pointer]
  - contentinfo [ref=e31]:
    - list [ref=e32]:
      - listitem [ref=e33]:
        - link "Twitter" [ref=e34] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e35]:
        - link "Facebook" [ref=e36] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e37]:
        - link "LinkedIn" [ref=e38] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e39]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { LoginHelper } from './helpers/loginHelper';
  3   | 
  4   | test.describe('SauceDemo Checkout Negative Tests', () => {
  5   |   test('NT-SD-CHECKOUT-001: Attempt checkout with empty cart', async ({ page }) => {
  6   |     test.setTimeout(60000);
  7   |     const loginHelper = new LoginHelper(page);
  8   |     await loginHelper.login();
  9   |     await loginHelper.verifyLoggedIn();
  10  | 
  11  |     // Go directly to cart (should be empty)
  12  |     await page.locator('.shopping_cart_link').click();
  13  |     await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  14  | 
  15  |     // Verify cart is empty
  16  |     const cartItems = page.locator('.cart_item');
  17  |     await expect(cartItems).toHaveCount(0);
  18  | 
  19  |     // Checkout button is visible and enabled, but clicking should not proceed
  20  |     const checkoutButton = page.locator('#checkout');
  21  |     await expect(checkoutButton).toBeVisible();
  22  |     await expect(checkoutButton).toBeEnabled();
  23  | 
  24  |     // Clicking checkout with empty cart should not navigate
  25  |     await checkoutButton.click();
> 26  |     await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  27  |   });
  28  | 
  29  |   test('NT-SD-CHECKOUT-002: Checkout without First Name', async ({ page }) => {
  30  |     const loginHelper = new LoginHelper(page);
  31  |     await loginHelper.login();
  32  |     await loginHelper.verifyLoggedIn();
  33  | 
  34  |     // Add product to cart
  35  |     const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  36  |     await backpackItem.locator('button:has-text("Add to cart")').click();
  37  | 
  38  |     // Go to cart and checkout
  39  |     await page.locator('.shopping_cart_link').click();
  40  |     await page.locator('#checkout').click();
  41  | 
  42  |     // Leave first name empty, fill others
  43  |     await page.locator('#last-name').fill('Mustermann');
  44  |     await page.locator('#postal-code').fill('55116');
  45  | 
  46  |     // Try to continue
  47  |     await page.locator('#continue').click();
  48  | 
  49  |     // Should show error
  50  |     const errorMessage = page.locator('.error-message-container');
  51  |     await expect(errorMessage).toBeVisible();
  52  |     await expect(errorMessage).toContainText('First Name is required');
  53  |   });
  54  | 
  55  |   test('NT-SD-CHECKOUT-003: Checkout without Last Name', async ({ page }) => {
  56  |     const loginHelper = new LoginHelper(page);
  57  |     await loginHelper.login();
  58  |     await loginHelper.verifyLoggedIn();
  59  | 
  60  |     // Add product to cart
  61  |     const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  62  |     await backpackItem.locator('button:has-text("Add to cart")').click();
  63  | 
  64  |     // Go to cart and checkout
  65  |     await page.locator('.shopping_cart_link').click();
  66  |     await page.locator('#checkout').click();
  67  | 
  68  |     // Fill first name and postal code, leave last name empty
  69  |     await page.locator('#first-name').fill('Max');
  70  |     await page.locator('#postal-code').fill('55116');
  71  | 
  72  |     // Try to continue
  73  |     await page.locator('#continue').click();
  74  | 
  75  |     // Should show error
  76  |     const errorMessage = page.locator('.error-message-container');
  77  |     await expect(errorMessage).toBeVisible();
  78  |     await expect(errorMessage).toContainText('Last Name is required');
  79  |   });
  80  | 
  81  |   test('NT-SD-CHECKOUT-004: Checkout without Postal Code', async ({ page }) => {
  82  |     const loginHelper = new LoginHelper(page);
  83  |     await loginHelper.login();
  84  |     await loginHelper.verifyLoggedIn();
  85  | 
  86  |     // Add product to cart
  87  |     const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  88  |     await backpackItem.locator('button:has-text("Add to cart")').click();
  89  | 
  90  |     // Go to cart and checkout
  91  |     await page.locator('.shopping_cart_link').click();
  92  |     await page.locator('#checkout').click();
  93  | 
  94  |     // Fill first and last name, leave postal code empty
  95  |     await page.locator('#first-name').fill('Max');
  96  |     await page.locator('#last-name').fill('Mustermann');
  97  | 
  98  |     // Try to continue
  99  |     await page.locator('#continue').click();
  100 | 
  101 |     // Should show error
  102 |     const errorMessage = page.locator('.error-message-container');
  103 |     await expect(errorMessage).toBeVisible();
  104 |     await expect(errorMessage).toContainText('Postal Code is required');
  105 |   });
  106 | 
  107 |   test('NT-SD-CHECKOUT-005: Remove product from cart and attempt checkout', async ({ page }) => {
  108 |     const loginHelper = new LoginHelper(page);
  109 |     await loginHelper.login();
  110 |     await loginHelper.verifyLoggedIn();
  111 | 
  112 |     // Add product to cart
  113 |     const backpackItem = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  114 |     await backpackItem.locator('button:has-text("Add to cart")').click();
  115 | 
  116 |     // Go to cart
  117 |     await page.locator('.shopping_cart_link').click();
  118 |     await expect(page.locator('.cart_item')).toHaveCount(1);
  119 | 
  120 |     // Remove the product
  121 |     await page.locator('.cart_item').locator('button:has-text("Remove")').click();
  122 | 
  123 |     // Cart should be empty
  124 |     const cartItems = page.locator('.cart_item');
  125 |     await expect(cartItems).toHaveCount(0);
  126 | 
```