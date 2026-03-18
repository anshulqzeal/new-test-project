import { BasePage } from './base.page';
import { Locator } from '@playwright/test';

export class DuckDuckGoPage extends BasePage {
    private searchInput: Locator;
    private resultsContainer: Locator;

    constructor(page: Page, context?: BrowserContext, browser?: Browser) {
        super(page, context, browser);
        this.searchInput = this.getLocator('input[name="q"]');
        this.resultsContainer = this.getLocator('#links');
    }

    async verifyPageTitleContains(expectedTitle: string): Promise<boolean> {
        const title = await this.getPageTitle();
        return title.includes(expectedTitle);
    }

    async isSearchInputVisible(): Promise<boolean> {
        return await this.searchInput.isVisible();
    }

    async isSearchInputEnabled(): Promise<boolean> {
        return await this.searchInput.isEnabled();
    }

    async isSearchInputEmpty(): Promise<boolean> {
        const value = await this.searchInput.inputValue();
        return value === '';
    }

    async enterSearchText(text: string): Promise<void> {
        await this.searchInput.fill(text);
    }

    async submitSearch(): Promise<void> {
        await this.searchInput.press('Enter');
    }

    async isResultsContainerVisible(): Promise<boolean> {
        return await this.resultsContainer.isVisible();
    }

    async verifyFirstResultContainsText(expectedText: string): Promise<boolean> {
        const firstResult = this.resultsContainer.locator('article').first();
        const textContent = await firstResult.textContent();
        return textContent?.toLowerCase().includes(expectedText.toLowerCase()) ?? false;
    }
}