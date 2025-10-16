import type { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async acceptCookies() {
    const selectors = [
      // explicit XPath for Belgian 'Aanvaarden' button
      'xpath=//button[normalize-space(text())="Aanvaarden"]',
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
  } catch (err) { console.warn('selectDepartureByCode attempt failed for selector', sel, err); }
    }
    return false;
  }

  async openDepartureDropdown() { await this.page.click('button[data-testid="departure-airport"]'); }
  async getDepartureOptions() { return this.page.locator('ul[data-testid="departure-options"] li'); }
  async selectDepartureByIndex(index: number) {
    const items = await this.getDepartureOptions();
    await items.nth(index).click();
  }

  // New: select departure airport by IATA code (e.g., LHR)
  async selectDepartureByCode(code: string) {
    // Try a few common selectors for the departure input used on TUI BE/NL
    const inputSelectors = [
      'input[aria-label*="Vertrek"], input[placeholder*="Vertrek"], input[name*="departure"], input[id*="departure"]',
      'input[data-testid="departure-airport-input"]',
      'input#departure',
    ];
    for (const sel of inputSelectors) {
      try {
        const input = this.page.locator(sel).first();
        await input.waitFor({ state: 'visible', timeout: 3000 });
        await input.fill(code);
        // wait for dropdown items and pick the item that contains the code
        const optionSelector = 'ul[role="listbox"] li, ul[data-testid="departure-options"] li, div.autocomplete__item';
        await this.page.waitForSelector(optionSelector, { timeout: 3000 });
        const matches = await this.page.locator(optionSelector).filter({ hasText: code }).first();
        if (await matches.count()) {
          await matches.click();
          return true;
        }
        // fallback: click first dropdown item
        const first = this.page.locator(optionSelector).first();
        if (await first.count()) { await first.click(); return true; }
  } catch (err) { console.warn('selectDestinationByCode attempt failed for selector', sel, err); }
    }
    return false;
  }

  async openDestinationDropdown() { await this.page.click('button[data-testid="destination-airport"]'); }
  async getDestinationOptions() { return this.page.locator('ul[data-testid="destination-options"] li'); }
  async selectDestinationByIndex(index: number) { const items = await this.getDestinationOptions(); await items.nth(index).click(); }

  // New: select destination airport by IATA code (e.g., HYD)
  async selectDestinationByCode(code: string) {
    const inputSelectors = [
      'input[aria-label*="Bestemming"], input[placeholder*="Bestemming"], input[name*="destination"], input[id*="destination"]',
      'input[data-testid="destination-airport-input"]',
      'input#destination',
    ];
    for (const sel of inputSelectors) {
      try {
        const input = this.page.locator(sel).first();
        await input.waitFor({ state: 'visible', timeout: 3000 });
        await input.fill(code);
        const optionSelector = 'ul[role="listbox"] li, ul[data-testid="destination-options"] li, div.autocomplete__item';
        await this.page.waitForSelector(optionSelector, { timeout: 3000 });
        const matches = await this.page.locator(optionSelector).filter({ hasText: code }).first();
        if (await matches.count()) { await matches.click(); return true; }
        const first = this.page.locator(optionSelector).first();
        if (await first.count()) { await first.click(); return true; }
      } catch (_) {}
    }
    return false;
  }

  async openDatepicker() { await this.page.click('input[name="departureDate"]'); }
  async selectFirstAvailableDate() { await this.page.click('button[data-testid="available-date"]'); }

  async openRoomsGuests() { await this.page.click('button[data-testid="rooms-guests"]'); }
  async setAdults(count: number) { await this.page.fill('input[name="adults"]', String(count)); }
  async setChildren(count: number) { await this.page.fill('input[name="children"]', String(count)); }
  async setChildAge(index: number, age: number) { await this.page.selectOption(`select[name="child-age-${index}"]`, String(age)); }

  async clickSearch() { await this.page.click('button[type="submit"]'); }
}
