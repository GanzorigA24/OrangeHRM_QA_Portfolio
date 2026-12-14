import { Page, Locator } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly adminMenu: Locator;
  readonly systemUsersHeading: Locator;
  readonly searchButton: Locator;
  readonly usernameSearchInput: Locator;
  readonly userRoleField: Locator;
  readonly resultsTable: Locator;
  readonly resultRows: Locator;

  constructor(page: Page) {
    this.page = page;

    this.adminMenu = page.getByRole('link', {
      name: 'Admin',
    });

    this.systemUsersHeading = page.getByRole('heading', {
      name: 'System Users',
    });

    this.searchButton = page.getByRole('button', {
      name: 'Search',
    });

    this.usernameSearchInput = page
      .locator('.oxd-input-group')
      .filter({
        has: page.getByText('Username', { exact: true }),
      })
      .locator('input');

    this.userRoleField = page
      .locator('.oxd-input-group')
      .filter({
        has: page.getByText('User Role', { exact: true }),
      });

    this.resultsTable = page.getByRole('table');

    this.resultRows = this.resultsTable
      .locator('.oxd-table-body .oxd-table-row');
  }

  async navigateToAdmin() {
    await this.adminMenu.click();
  }

  async searchByUsername(username: string) {
    await this.usernameSearchInput.fill(username);
    await this.searchButton.click();
  }

  async filterByUserRole(role: string) {
    if (!['Admin', 'ESS'].includes(role)) {
      throw new Error(`Unsupported user role: ${role}`);
    }

    await this.userRoleField.locator('.oxd-select-text').click();

    const roleOption = this.page
      .locator('.oxd-select-dropdown')
      .getByText(role, { exact: true });

    await roleOption.click();
    await this.searchButton.click();
  }

  async getResultCount() {
    return await this.resultRows.count();
  }

  async getUserRoleFromRow(index: number) {
    const row = this.resultRows.nth(index);

    return await row
      .getByRole('cell')
      .nth(2)
      .innerText();
  }
}