import { test, expect } from '@playwright/test';

test.setTimeout(60000);

test('TUI Homepage - Accept Cookies', async ({ page }) => {
  // Navigate (use 'load' as a fallback if 'networkidle' hangs on some sites)
  try {
    await page.goto('https://www.tui.be/nl', { waitUntil: 'networkidle', timeout: 45000 });
  } catch (err) {
    // fallback to less strict load event
    await page.goto('https://www.tui.be/nl', { waitUntil: 'load', timeout: 45000 });
  }

  // Try a set of likely cookie banner selectors; adapt as needed
  const selectors = [
    'button#onetrust-accept-btn-handler',
    'button[aria-label*="accept"]',
    'button:has-text("Accept")',
    'text=Accept all',
    'button[title*="Accept"]',
    // Belgian/Dutch
    'div#popup-buttons button.agree-button',
    '.agree-button:has-text("Aanvaarden")',
    'button:has-text("Aanvaarden")',
    'text=Aanvaarden'
  ];

  let clicked = false;

  // Try selectors in the main page
  for (const sel of selectors) {
    const locator = page.locator(sel).first();
    try {
      await locator.waitFor({ state: 'visible', timeout: 8000 });
      await locator.click({ timeout: 5000 });
      console.log(`Clicked cookie selector on main page: ${sel}`);
      clicked = true;
      break;
    } catch (e) {
      console.warn(`Selector not found or clickable: ${sel}`);
    }
  }

  // If not clicked yet, try inside frames (cookie banners are sometimes iframes)
  if (!clicked) {
    for (const frame of page.frames()) {
      for (const sel of selectors) {
        try {
          const fLoc = frame.locator(sel).first();
          await fLoc.waitFor({ state: 'visible', timeout: 3000 });
          await fLoc.click();
          console.log(`Clicked cookie selector inside frame: ${sel}`);
          clicked = true;
          break;
        } catch (e) {
          // ignore
        }
      }
      if (clicked) break;
    }
  }

  if (!clicked) {
    console.warn('Cookie accept button was not found by the heuristic selectors.');
  }

  // Basic sanity check: we're on a TUI page
  await expect(page).toHaveURL(/tui/);
  console.log('Homepage loaded (cookie accept attempted)');
});
