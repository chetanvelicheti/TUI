import type { Page } from '@playwright/test';

export class FlightsPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async selectFirstAvailableFlight() { await this.page.click('div[data-testid="flight-option"] >> nth=0 button'); }
  async continueToPassenger() { await this.page.click('button[data-testid="continue-to-passenger"]'); }
}
