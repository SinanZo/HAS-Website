import { test, expect } from '@playwright/test';
for (const route of ['/', '/products', '/contact']) {
  test('production route renders: ' + route, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', r => {
      const url = new URL(r.request().url());
      if (url.hostname === '127.0.0.1' && r.request().method() === 'GET') return r.continue();
      return r.abort();
    });
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator('#root main')).toBeVisible();
    await expect(page.locator('#root main')).not.toBeEmpty();
    await expect(page.locator('#root main')).not.toContainText('Loading...');
    expect(errors).toEqual([]);
  });
}
