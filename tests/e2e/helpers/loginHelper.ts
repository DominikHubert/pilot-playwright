import { expect, Page } from '@playwright/test';

export class LoginHelper {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username: string = 'standard_user', password: string = 'secret_sauce') {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.locator('#user-name').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login-button').click();
   
  }

  async verifyLoggedIn() {
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }
}