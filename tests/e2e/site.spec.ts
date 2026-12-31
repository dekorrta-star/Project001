import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('homepage renders the restaurant demo and main sections', async ({ page }) => {
  await expect(page).toHaveTitle(/Olive & Ember/);
  await expect(
    page.getByRole('heading', { name: /Where the Olive Meets the Ember/ })
  ).toBeVisible();

  for (const section of ['about', 'menu', 'gallery', 'features', 'testimonials', 'contact']) {
    await expect(page.locator(`#${section}`)).toHaveCount(1);
  }
});

test('menu category tabs switch the visible dishes', async ({ page }) => {
  await page.getByRole('tab', { name: 'Mains' }).click();
  await expect(page.getByText('Wood-Fired Ribeye')).toBeVisible();
  await expect(page.getByText('Ember-Charred Olives')).toHaveCount(0);

  await page.getByRole('tab', { name: 'Drinks' }).click();
  await expect(page.getByRole('heading', { name: 'Smoked Rosemary Fizz', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Blood Orange Spritz', exact: true })).toBeVisible();
});

test('reservation dialog stays open for inner clicks and closes with Escape', async ({ page }) => {
  await page.locator('#home').getByRole('button', { name: 'Reserve a Table', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await dialog.locator('#res-name').fill('Demo Guest');
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('contact form displays an honest demo confirmation', async ({ page }) => {
  const form = page.locator('#contact form');
  await form.locator('#name').fill('Demo Guest');
  await form.locator('#email').fill('demo@example.com');
  await form.locator('#date').fill('2027-01-15');
  await form.locator('#time').fill('19:00');
  await form.getByRole('button', { name: /Submit Request/ }).click();

  await expect(page.locator('#contact').getByRole('heading', { name: 'Demo complete' })).toBeVisible();
  await expect(page.locator('#contact').getByText(/nothing was sent/i)).toBeVisible();
});

test('WhatsApp placeholder displays a notice instead of opening a fake chat', async ({ page }) => {
  await page.getByRole('button', { name: /WhatsApp chat/ }).click();
  await expect(page.getByRole('alert')).toContainText('No WhatsApp number is connected');
});

test('mobile navigation opens, navigates to a section and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();

  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();

  await page.locator('header').getByRole('button', { name: 'Gallery', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  await expect(page.locator('#gallery')).toBeInViewport();
});

test('desktop and mobile layouts do not create horizontal page overflow', async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const widths = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      root: document.getElementById('root')?.scrollWidth ?? 0,
    }));

    expect(
      Math.max(widths.document, widths.body, widths.root),
      `Horizontal overflow at viewport width ${viewport.width}: ${JSON.stringify(widths)}`
    ).toBeLessThanOrEqual(widths.viewport + 1);
  }
});

async function revealAllSections(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const viewportHeight = await page.evaluate(() => window.innerHeight);

  for (let y = 0; y < height; y += Math.max(300, Math.floor(viewportHeight * 0.75))) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(100);
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
}

test('captures desktop and mobile visual evidence for review', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await revealAllSections(page);
  await page.screenshot({
    path: testInfo.outputPath('desktop-full-page.png'),
    fullPage: true,
    animations: 'disabled',
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await revealAllSections(page);
  await page.screenshot({
    path: testInfo.outputPath('mobile-full-page.png'),
    fullPage: true,
    animations: 'disabled',
  });
});
