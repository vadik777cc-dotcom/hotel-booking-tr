import { test, expect } from '@playwright/test';

function futureDate(daysFromNow) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

test.describe('TR booking flow', () => {
  test('home → book → success → admin confirm', async ({ page }) => {
    page.on('dialog', d => d.accept());

    await page.goto('/tr/odalar/deniz-suit');

    await page.fill('input[name="guest_name"]', 'E2E Misafir');
    await page.fill('input[name="guest_email"]', 'e2e@test.com');
    await page.fill('input[name="guest_phone"]', '+905551234567');
    await page.fill('input[name="check_in"]', futureDate(14));
    await page.fill('input[name="check_out"]', futureDate(17));
    await page.click('button[type="submit"]');

    await page.waitForURL(/basarili/);
    await expect(page.locator('h1')).toContainText(/Talebiniz/i);

    await page.goto('/admin/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'deniz2026!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/admin\/bookings/);

    // Navigate to latest pending booking
    const firstRow = page.locator('table tbody tr.row-pending').first();
    await expect(firstRow).toBeVisible();
    const bookingId = await firstRow.locator('td').first().textContent();
    await page.goto(`/admin/bookings/${bookingId?.trim()}`);

    await expect(page.locator('#btn-confirm')).toBeVisible();
    await page.click('#btn-confirm');

    await expect(page.locator('.action-msg.success, .badge-confirmed')).toBeVisible({ timeout: 10000 });
  });
});

test.describe('EN smoke', () => {
  test('English homepage loads', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('h1.hero-title')).toContainText(/Aegean|tranquility/i);
  });

  test('English rooms page', async ({ page }) => {
    await page.goto('/en/rooms');
    await expect(page.locator('h1')).toContainText(/Rooms/i);
  });
});

test.describe('AR RTL', () => {
  test('Arabic page has dir=rtl', async ({ page }) => {
    await page.goto('/ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });
});
