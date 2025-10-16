import type { Page } from '@playwright/test';

export class HotelPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async continueToFlights() { await this.page.click('button[data-testid="continue-button"]'); }
}
