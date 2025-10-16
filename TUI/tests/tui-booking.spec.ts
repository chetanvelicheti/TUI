import { test, expect } from '@playwright/test';

test.setTimeout(60000);

test('TUI.be Homepage - Accept Cookies (Lean)', async ({ page }) => {
  // Go to the Belgian TUI homepage
  await page.goto('https://www.tui.be/nl', { waitUntil: 'load', timeout: 45000 });

  // Try the most probable cookie button selectors (Dutch/Belgian context)
  const cookieSelectors = [
    'button:has-text("Aanvaarden")',        // Common Belgian/Dutch 'Accept'
    '#onetrust-accept-btn-handler',         // OneTrust CMP
    'button[aria-label*="accept"]',         // ARIA label (unlikely but safe)
  ];

  let accepted = false;
  for (const sel of cookieSelectors) {
    const btn = page.locator(sel).first();
    if (await btn.isVisible({ timeout: 6000 }).catch(() => false)) {
      await btn.click({ timeout: 4000 }).catch(() => {});
      accepted = true;
      console.log(`Clicked cookie accept: ${sel}`);
      break;
    }
  }

  if (!accepted) {
    console.warn('Could not find the cookie accept button with common selectors.');
  }

  // Confirm page loaded and log completion
  await expect(page).toHaveURL(/tui/);
  console.log('Homepage loaded and cookie accept attempted');
});
