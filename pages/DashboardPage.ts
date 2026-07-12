import { Locator, Page } from '@playwright/test';

export class DashboardPage{
  readonly page:  Page;
  readonly dashboardTitle: Locator;

  constructor(page: Page){
    this.page = page;
    this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
  }
}