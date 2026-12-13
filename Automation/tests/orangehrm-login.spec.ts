import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('OrangeHRM login page loads successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await expect(page).toHaveTitle(/OrangeHRM/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('OrangeHRM shows an error for invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
});

test('TC-003: Empty login fields show required validation', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.loginButton.click();

  await expect(page.getByText('Required').first()).toBeVisible();
  await expect(page.getByText('Required').nth(1)).toBeVisible();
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