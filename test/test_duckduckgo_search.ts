import { test, expect } from '@playwright/test';
import { DuckDuckGoPage } from '../src/pages/duckduckgo.page';

// Test suite for DuckDuckGo search functionality

test.describe('DuckDuckGo Search Functionality', () => {
  let duckDuckGoPage: DuckDuckGoPage;

  test.beforeEach(async ({ page }) => {
    duckDuckGoPage = new DuckDuckGoPage(page);
    await page.goto('https://duckduckgo.com');
  });

  test('should load DuckDuckGo homepage', async () => {
    await duckDuckGoPage.verifyPageTitleContains('DuckDuckGo');
  });

  test('should verify search input field properties', async () => {
    await expect(duckDuckGoPage.isSearchInputVisible()).toBeTruthy();
    await expect(duckDuckGoPage.isSearchInputEnabled()).toBeTruthy();
    await expect(duckDuckGoPage.isSearchInputEmpty()).toBeTruthy();
  });

  test('should search for Selenium and verify results', async () => {
    await duckDuckGoPage.enterSearchText('Selenium');
    await expect(duckDuckGoPage.getSearchInputValue()).toBe('Selenium');
    await duckDuckGoPage.submitSearch();
    await expect(page).toHaveURL(/q=Selenium/);
    await expect(duckDuckGoPage.isResultsContainerVisible()).toBeTruthy();
    await expect(duckDuckGoPage.verifyFirstResultContainsText('Selenium')).toBeTruthy();
    await expect(duckDuckGoPage.getSearchInputValue()).toBe('Selenium');
  });

  test('should search for Playwright and verify results', async () => {
    await duckDuckGoPage.enterSearchText('Playwright');
    await duckDuckGoPage.submitSearch();
    await expect(page).toHaveURL(/q=Playwright/);
    await expect(duckDuckGoPage.isResultsContainerVisible()).toBeTruthy();
    await expect(duckDuckGoPage.verifyFirstResultContainsText('Playwright')).toBeTruthy();
  });
});
