import type { Page } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async waitForResults() { await this.page.waitForSelector('div[data-testid="search-results"]', { timeout: 20000 }); }
  async selectFirstHotel() { await this.page.click('article[data-testid="hotel-result"] >> nth=0'); }
}
