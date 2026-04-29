# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: buttons.spec.ts >> Botones de ProjectForm >> botón submit "Create Project" existe y es clickeable
- Location: tests-functional/buttons.spec.ts:25:3

# Error details

```
Error: Channel closed
```

```
Error: expect.toBeVisible: Target page, context or browser has been closed
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - heading "Test Gestion" [level=1] [ref=e4]
  - generic [ref=e5]:
    - generic [ref=e6]:
      - text: Email
      - textbox "Email" [active] [ref=e7]
    - generic [ref=e8]:
      - text: Password
      - textbox "Password" [ref=e9]
    - button "Login" [ref=e10]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Botones de LoginForm', () => {
  4  |   test('botón submit existe y es clickeable', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     const submitBtn = page.getByRole('button', { name: /login/i });
  7  |     await expect(submitBtn).toBeVisible();
  8  |     await expect(submitBtn).toBeEnabled();
  9  |   });
  10 | 
  11 |   test('botón submit tiene el texto correcto', async ({ page }) => {
  12 |     await page.goto('/');
  13 |     const submitBtn = page.getByRole('button', { name: /login/i });
  14 |     await expect(submitBtn).toHaveText('Login');
  15 |   });
  16 | 
  17 |   test('botón submit está deshabilitado cuando loading=true', async ({ page }) => {
  18 |     await page.goto('/');
  19 |     const submitBtn = page.getByRole('button', { name: /login/i });
  20 |     await expect(submitBtn).toBeEnabled();
  21 |   });
  22 | });
  23 | 
  24 | test.describe('Botones de ProjectForm', () => {
  25 |   test('botón submit "Create Project" existe y es clickeable', async ({ page }) => {
  26 |     await page.goto('/');
  27 |     await page.getByRole('button', { name: /login/i }).click();
  28 |     await page.waitForURL(/\/.*/, { timeout: 5000 }).catch(() => {});
  29 |     const submitBtn = page.getByRole('button', { name: /create project/i });
> 30 |     await expect(submitBtn).toBeVisible();
     |                             ^ Error: expect.toBeVisible: Target page, context or browser has been closed
  31 |     await expect(submitBtn).toBeEnabled();
  32 |   });
  33 | 
  34 |   test('botón submit "Update Project" existe en modo edición', async ({ page }) => {
  35 |     await page.goto('/');
  36 |     await page.waitForTimeout(1000);
  37 |     const updateBtn = page.getByRole('button', { name: /update project/i });
  38 |     await expect(updateBtn).toBeHidden();
  39 |   });
  40 | 
  41 |   test('botón AI Suggestions toggle existe', async ({ page }) => {
  42 |     await page.goto('/');
  43 |     await page.waitForTimeout(1000);
  44 |     const aiBtn = page.getByRole('button', { name: /ai suggestions/i });
  45 |     await expect(aiBtn).toBeHidden();
  46 |   });
  47 | });
  48 | 
  49 | test.describe('Botones de ProjectList', () => {
  50 |   test('botón Delete existe y es clickeable', async ({ page }) => {
  51 |     await page.goto('/');
  52 |     await page.waitForTimeout(1000);
  53 |     const deleteBtn = page.getByRole('button', { name: /delete/i });
  54 |     await expect(deleteBtn).toBeHidden();
  55 |   });
  56 | 
  57 |   test('botón Delete está deshabilitado mientras se elimina', async ({ page }) => {
  58 |     await page.goto('/');
  59 |     await page.waitForTimeout(1000);
  60 |     const deleteBtn = page.getByRole('button', { name: /delete/i });
  61 |     await expect(deleteBtn).toBeHidden();
  62 |   });
  63 | });
  64 | 
  65 | test.describe('Botón Logout en App', () => {
  66 |   test('botón Logout existe cuando el usuario está autenticado', async ({ page }) => {
  67 |     await page.goto('/');
  68 |     await page.waitForTimeout(1000);
  69 |     const logoutBtn = page.getByRole('button', { name: /logout/i });
  70 |     await expect(logoutBtn).toBeHidden();
  71 |   });
  72 | });
```