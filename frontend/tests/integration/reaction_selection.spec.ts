import { test, expect } from '@playwright/test';

test.describe('Reaction Selection Flow', () => {
  test('should load default reaction and switch within 1 second', async ({ page }) => {
    await page.goto('/');

    // Verify default reaction is visible
    await expect(page.getByRole('heading', { name: /u-235.*fission/i })).toBeVisible();

    // Open menu and select different reaction
    await page.getByRole('button', { name: /select reaction/i }).click();

    const startTime = Date.now();
    await page.getByRole('menuitem', { name: /deuterium-tritium fusion/i }).click();
    
    // Wait for reaction to update
    await expect(page.getByRole('heading', { name: /deuterium-tritium fusion/i })).toBeVisible();
    
    const elapsed = Date.now() - startTime;
    expect(elapsed).toBeLessThan(1000);
  });

  test('should highlight currently selected reaction in menu', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /select reaction/i }).click();

    // Default reaction should be highlighted
    const selected = page.getByRole('menuitem', { name: /u-235.*fission/i });
    await expect(selected).toHaveAttribute('aria-current', 'true');
  });

  test('should update menu highlight after selection', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /select reaction/i }).click();
    await page.getByRole('menuitem', { name: /proton-proton fusion/i }).click();

    // Reopen menu
    await page.getByRole('button', { name: /select reaction/i }).click();

    // New selection should be highlighted
    const selected = page.getByRole('menuitem', { name: /proton-proton fusion/i });
    await expect(selected).toHaveAttribute('aria-current', 'true');
  });
});
