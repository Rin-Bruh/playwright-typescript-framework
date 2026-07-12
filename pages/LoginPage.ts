import { Locator, Page } from '@playwright/test';
import process from 'process';

export class LoginPage{
  readonly page:  Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsErrorPopup: Locator;

  constructor(page: Page){
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' })
    this.passwordInput = page.getByRole('textbox', { name: 'Password' })
    this.loginButton = page.getByRole('button', { name: 'Login' })
    this.invalidCredentialsErrorPopup = page.getByRole('alert');
  }

  /**
   * To open URL in the browser
   */
  async gotoOrangeHrm(){
    await this.page.goto(`${process.env.BASE_URL}/web/index.php/auth/login`);
  }

  /**
   * Logs into the OrangeHRM application.
   * @param username 
   * @param password 
   */
  async loginOrangeHrm(username: string, password: string){
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}