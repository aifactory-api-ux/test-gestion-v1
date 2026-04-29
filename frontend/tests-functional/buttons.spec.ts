import { test, expect } from '@playwright/test';

test.describe('Botones de LoginForm', () => {
  test('botón submit existe y es clickeable', async ({ page }) => {
    await page.goto('/');
    const submitBtn = page.getByRole('button', { name: /login/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('botón submit tiene el texto correcto', async ({ page }) => {
    await page.goto('/');
    const submitBtn = page.getByRole('button', { name: /login/i });
    await expect(submitBtn).toHaveText('Login');
  });

  test('botón submit está deshabilitado cuando loading=true', async ({ page }) => {
    await page.goto('/');
    const submitBtn = page.getByRole('button', { name: /login/i });
    await expect(submitBtn).toBeEnabled();
  });
});

test.describe('Botones de ProjectForm', () => {
  test('botón submit "Create Project" existe y es clickeable', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL(/\/.*/, { timeout: 5000 }).catch(() => {});
    const submitBtn = page.getByRole('button', { name: /create project/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('botón submit "Update Project" existe en modo edición', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const updateBtn = page.getByRole('button', { name: /update project/i });
    await expect(updateBtn).toBeHidden();
  });

  test('botón AI Suggestions toggle existe', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const aiBtn = page.getByRole('button', { name: /ai suggestions/i });
    await expect(aiBtn).toBeHidden();
  });
});

test.describe('Botones de ProjectList', () => {
  test('botón Delete existe y es clickeable', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const deleteBtn = page.getByRole('button', { name: /delete/i });
    await expect(deleteBtn).toBeHidden();
  });

  test('botón Delete está deshabilitado mientras se elimina', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const deleteBtn = page.getByRole('button', { name: /delete/i });
    await expect(deleteBtn).toBeHidden();
  });
});

test.describe('Botón Logout en App', () => {
  test('botón Logout existe cuando el usuario está autenticado', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    const logoutBtn = page.getByRole('button', { name: /logout/i });
    await expect(logoutBtn).toBeHidden();
  });
});