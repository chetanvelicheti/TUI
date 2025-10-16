import type { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async acceptCookies() {
    const selectors = [
      'button#onetrust-accept-btn-handler',
      'button[aria-label*="accept"]',
      'button:has-text("Accept")',
      'text=Accept all',
      // Dutch / Belgian variants
      'div#popup-buttons button.agree-button',
      '.agree-button:has-text("Aanvaarden")',
      'button:has-text("Aanvaarden")',
      'text=Aanvaarden',
    ];
    for (const sel of selectors) {
      try {
        await this.page.locator(sel).first().waitFor({ state: 'visible', timeout: 3000 });
        await this.page.click(sel);
        return true;
      } catch (_) {}
    }
    return false;
  }

  async openDepartureDropdown() { await this.page.click('button[data-testid="departure-airport"]'); }
  async getDepartureOptions() { return this.page.locator('ul[data-testid="departure-options"] li'); }
  async selectDepartureByIndex(index: number) {
    const items = await this.getDepartureOptions();
    await items.nth(index).click();
  }

  async openDestinationDropdown() { await this.page.click('button[data-testid="destination-airport"]'); }
  async getDestinationOptions() { return this.page.locator('ul[data-testid="destination-options"] li'); }
  async selectDestinationByIndex(index: number) { const items = await this.getDestinationOptions(); await items.nth(index).click(); }

  async openDatepicker() { await this.page.click('input[name="departureDate"]'); }
  async selectFirstAvailableDate() { await this.page.click('button[data-testid="available-date"]'); }

  async openRoomsGuests() { await this.page.click('button[data-testid="rooms-guests"]'); }
  async setAdults(count: number) { await this.page.fill('input[name="adults"]', String(count)); }
  async setChildren(count: number) { await this.page.fill('input[name="children"]', String(count)); }
  async setChildAge(index: number, age: number) { await this.page.selectOption(`select[name="child-age-${index}"]`, String(age)); }

  async clickSearch() { await this.page.click('button[type="submit"]'); }
}
