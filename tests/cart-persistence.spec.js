import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/products');
  await page.evaluate(() => localStorage.clear());
});

test('cart persists after reload', async ({ page }) => {
  await page.getByTestId('add-to-cart-1').click();

  await page.reload();

  await page.goto('/cart');

  await expect(
    page.getByTestId('cart-item-1')
  ).toBeVisible();

  const cartData = await page.evaluate(() =>
    localStorage.getItem('cart')
  );

  expect(cartData).not.toBeNull();
});