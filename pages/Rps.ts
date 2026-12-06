import { Page, Locator } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

export class RpsPage {
  readonly page: Page;
  readonly rock: Locator;
  readonly paper: Locator;
  readonly scissors: Locator;
  readonly userScore: Locator;
  readonly computerScore: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    this.page = page;
    this.rock = page.locator('#rock');
    this.paper = page.locator('#paper');
    this.scissors = page.locator('#scissors');
    this.userScore = page.locator('#user-score');
    this.computerScore = page.locator('#Computer-score');
    this.message = page.locator('#msg');
  }

  async open() {
    const url = pathToFileURL(path.join(process.cwd(), 'index.html')).href;
    await this.page.goto(url);
  }
}