// Prueba de extremo a extremo (E2E): un navegador real usa la aplicación como lo haría una persona.
// Ejecuta:  npm run test:e2e   (la primera vez: npx playwright install chromium)
import { expect, test } from '@playwright/test';

test('carga la página principal sin errores', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('body')).toBeVisible();
});

test('mantiene el contenedor principal visible en el navegador', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#app, main, body').first()).toBeVisible();
});