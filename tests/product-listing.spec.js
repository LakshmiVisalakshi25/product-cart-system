import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/products');
});

test('products page loads and shows cart count', async ({ page }) => {
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});

test('displays at least 5 products', async ({ page }) => {
  const products = page.locator('[data-testid^="product-card-"]');

  await expect(products).toHaveCount(5);
});

test('adding products updates cart count', async ({ page }) => {
  await page.getByTestId('add-to-cart-1').click();

  await expect(page.getByTestId('cart-count')).toHaveText('1');

  await page.getByTestId('add-to-cart-2').click();

  await expect(page.getByTestId('cart-count')).toHaveText('2');
});