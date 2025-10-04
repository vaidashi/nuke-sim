import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility - Menu', () => {
  test('should have no accessibility violations on menu', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /select reaction/i }).click();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .include('[role="menu"]')
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should have proper ARIA roles and labels', async ({ page }) => {
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: /select reaction/i });
    await expect(menuButton).toHaveAttribute('aria-haspopup', 'menu');

    await menuButton.click();

    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();

    const menuItems = page.getByRole('menuitem');
    expect(await menuItems.count()).toBeGreaterThan(0);
  });

  test('should support keyboard navigation', async ({ page }) => {
    await page.goto('/');

    // Tab to menu button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    // Arrow down through items
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');

    // Select with Enter
    await page.keyboard.press('Enter');

    // Reaction should change
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(/u-235.*fission/i);
  });
});
