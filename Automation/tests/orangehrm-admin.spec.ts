import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { AdminPage } from '../Pages/AdminPage';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);
});

test('TC-006: Open Admin User Management', async ({ page }) => {
  const adminPage = new AdminPage(page);

  await adminPage.navigateToAdmin();

  await expect(adminPage.systemUsersHeading).toBeVisible();
});

test('Search for an existing username', async ({ page }) => {
  const adminPage = new AdminPage(page);

  await adminPage.navigateToAdmin();

  await expect(adminPage.systemUsersHeading).toBeVisible();

  await adminPage.searchByUsername('Admin');

  await expect(adminPage.resultsTable).toContainText('Admin');
  await expect(
    adminPage.resultsTable.getByRole('row').nth(1)
  ).toBeVisible();
});

test('TC-019: Filter users by Admin role', async ({ page }) => {
  const adminPage = new AdminPage(page);

  await adminPage.navigateToAdmin();

  await expect(adminPage.systemUsersHeading).toBeVisible();

  await adminPage.filterByUserRole('Admin');

  await expect(adminPage.resultsTable).toContainText('Admin', {
    timeout: 10000,
  });

  // Verify that all returned users have the Admin role.
  await expect.poll(
    async () => {
      const rowCount = await adminPage.getResultCount();

      if (rowCount === 0) {
        return false;
      }

      for (let i = 0; i < rowCount; i++) {
        const role = await adminPage.getUserRoleFromRow(i);

        if (role.trim() !== 'Admin') {
          return false;
        }
      }

      return true;
    },
    { timeout: 15000 }
  ).toBe(true);
});