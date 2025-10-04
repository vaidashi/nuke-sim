import { test, expect } from '@playwright/test';

test.describe('Offline Fallback', () => {
  test('should show error and preserve reaction when network fails', async ({ page, context }) => {
    await page.goto('/');

    // Verify default reaction loads
    await expect(page.getByRole('heading', { name: /u-235.*fission/i })).toBeVisible();

    // Simulate offline by blocking network
    await context.setOffline(true);

    // Attempt to switch reaction
    await page.getByRole('button', { name: /select reaction/i }).click();
    await page.getByRole('menuitem', { name: /proton-proton fusion/i }).click();

    // Should show error banner
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByText(/error/i)).toBeVisible();

    // Previous reaction should still be visible
    await expect(page.getByRole('heading', { name: /u-235.*fission/i })).toBeVisible();
  });

  test('should work offline with embedded default reaction', async ({ page, context }) => {
    // Go offline before loading
    await context.setOffline(true);

    await page.goto('/');

    // Default reaction should still load (embedded)
    await expect(page.getByRole('heading', { name: /u-235.*fission/i })).toBeVisible();
    await expect(page.getByText(/reactants/i)).toBeVisible();
  });
});
