import type { Page } from '@playwright/test';

export class PassengerPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async continue() { await this.page.click('button[data-testid="final-continue"]'); }

  async fillPassengerDetails({ firstName, lastName }: { firstName?: string, lastName?: string }) {
    if (firstName !== undefined) await this.page.fill('input[name="firstName"]', firstName);
    if (lastName !== undefined) await this.page.fill('input[name="lastName"]', lastName);
  }

  async getFieldError(selector: string) { return this.page.locator(selector).textContent(); }
}
