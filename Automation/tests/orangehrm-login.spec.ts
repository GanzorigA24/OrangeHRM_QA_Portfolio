import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('TC-001: Log in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('TC-002: OrangeHRM shows an error for invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
});

test('TC-003: Empty login fields show required validation', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.loginButton.click();

  const requiredMessages = page.getByText('Required', {
    exact: true,
  });

  await expect(requiredMessages).toHaveCount(2);
});

test('TC-004: User can log out successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);

  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/auth\/login/);
  await expect(loginPage.loginButton).toBeVisible();
});

test('TC-005: Protected dashboard redirects after logout', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);

  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/auth\/login/);

  await page.goto('/web/index.php/dashboard/index');

  await expect(page).toHaveURL(/auth\/login/);
  await expect(loginPage.loginButton).toBeVisible();
});