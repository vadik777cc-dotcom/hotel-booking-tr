import { test, expect } from '@playwright/test';

function futureDate(daysFromNow) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

test.describe('TR booking flow', () => {
  test('home → book → success → admin confirm', async ({ page }) => {
    await page.addInitScript(() => { window.__E2E__ = true; });

    await page.goto('/tr/odalar/bogaz-suit');

    await page.fill('input[name="guest_name"]', 'E2E Misafir');
    await page.fill('input[name="guest_email"]', 'e2e@test.com');
    await page.fill('input[name="guest_phone"]', '+905551234567');
    await page.fill('input[name="check_in"]', futureDate(14));
    await page.fill('input[name="check_out"]', futureDate(17));
    await page.click('#booking-form button[type="submit"]');

    await page.waitForURL(/basarili/);
    await expect(page.locator('h1')).toContainText(/Talebiniz/i);

    await page.goto('/admin/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'deniz2026!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/admin\/bookings/);

    await page.goto('/admin/bookings?status=pending', { waitUntil: 'domcontentloaded' });
    const pendingRow = page.locator('table tbody tr.row-pending', { hasText: 'E2E Misafir' }).first();
    await expect(pendingRow).toBeVisible();
    await pendingRow.locator('a.admin-row-link').first().click();
    await expect(page).toHaveURL(/admin\/bookings\/\d+/);

    await expect(page.locator('#btn-confirm')).toBeVisible();
    await page.waitForFunction(() => document.body.dataset.adminReady === 'true');

    await page.click('#btn-confirm');
    await expect(page.locator('.action-msg.success, .badge-confirmed')).toBeVisible({ timeout: 12000 });
  });
});

test.describe('EN smoke', () => {
  test('English homepage loads', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('.rk-hero-title')).toBeVisible();
    await expect(page.locator('.rk-hero-lede')).toContainText(/Bosphorus|Istanbul|Boğaz/i);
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
