import { test, expect } from '@playwright/test';

test('homepage displays header, game grid and footer', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Header exists and shows GurungHub brand
  const header = page.locator('header');
  await expect(header).toBeVisible();
  await expect(header).toContainText('GurungHub');

  // Navigation links exist in header
  await expect(header).toContainText('Browse Games');
  await expect(header).toContainText('Upload Game');
  await expect(header).toContainText('Developer Logs');
  await expect(header).toContainText('Community');

  // Search input is present
  const searchInput = page.locator('header input[type="text"]');
  await expect(searchInput).toBeVisible();

  // Sidebar sections
  const sidebar = page.locator('aside');
  await expect(sidebar).toBeVisible();
  await expect(sidebar).toContainText('Popular Tags');
  await expect(sidebar).toContainText('Browse');
  await expect(sidebar).toContainText('Games by Price');
  await expect(sidebar).toContainText('Follow Us');

  // At least one game card is rendered
  const firstCard = page.locator('[data-testid="game-card"]').first();
  await expect(firstCard).toBeVisible();

  // Footer exists and shows GurungHub
  const footer = page.locator('footer');
  await expect(footer).toBeVisible();
  await expect(footer).toContainText('GurungHub');

  // Theme toggle button exists on the far right
  const toggleBtn = page.locator('button[aria-label*="mode"]');
  await expect(toggleBtn).toBeVisible();

  // Click toggle button to switch to light mode
  await toggleBtn.click();
  const html = page.locator('html');
  await expect(html).toHaveClass(/light/);

  // Click again to switch back to dark mode
  await toggleBtn.click();
  await expect(html).toHaveClass(/dark/);
});
