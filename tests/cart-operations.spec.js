import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/products');

  await page.evaluate(() => localStorage.clear());
});

test('increase and decrease quantity', async ({ page }) => {
  await page.getByTestId('add-to-cart-1').click();

  await page.goto('/cart');

  await expect(
    page.getByTestId('cart-item-quantity-1')
  ).toHaveText('1');

  await page.getByTestId('increase-quantity-1').click();

  await expect(
    page.getByTestId('cart-item-quantity-1')
  ).toHaveText('2');

  await page.getByTestId('decrease-quantity-1').click();

  await expect(
    page.getByTestId('cart-item-quantity-1')
  ).toHaveText('1');
});

test('remove item from cart', async ({ page }) => {
  await page.getByTestId('add-to-cart-1').click();

  await page.getByTestId('add-to-cart-2').click();

  await page.goto('/cart');

  await page.getByTestId('remove-item-1').click();

  await expect(
    page.getByTestId('cart-item-1')
  ).toHaveCount(0);

  await expect(
    page.getByTestId('cart-item-2')
  ).toBeVisible();

  await expect(
    page.getByTestId('cart-count')
  ).toHaveText('1');
});

test('shows total price correctly', async ({ page }) => {
  await page.goto('/products');

  await page.getByTestId('add-to-cart-1').click();
  await page.getByTestId('add-to-cart-2').click();

  await page.goto('/cart');

  await expect(
    page.getByTestId('cart-total')
  ).toHaveText('$1500.00');
});

test('shows empty cart message', async ({ page }) => {
  await page.goto('/products');

  await page.getByTestId('add-to-cart-1').click();

  await page.goto('/cart');

  await page.getByTestId('remove-item-1').click();

  await expect(
    page.getByTestId('cart-empty-message')
  ).toHaveText('Your cart is empty');
});