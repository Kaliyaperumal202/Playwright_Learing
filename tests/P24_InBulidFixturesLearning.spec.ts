
import { test, chromium, expect } from "@playwright/test"

/**
*Fixtures
=========
Fixtures help us to provide environment setup with pre and post condition

Browser Fixture
===============
Browsers are shared across tests to optimize resources.
Browser will initialize the browserType as part of Pre-condition and return the browser.
As well as it will close the Browser by itself as part of Post Condition

Context Fixture
===============
Isolated context for this test run. The page fixture belongs to this context as well.
Browser Context will initialize the browserType,browser and context as part of Pre-condition and return the context
As well as it will close the Browser,Browser Context by itself as part of Post Condition


Page Fixture
===============
Isolated page for this test run.
Page Fixture will initialize the browserType,browser,context, and page as part of Pre-condition and return the page
As well as it will close the Browser,Browser Context,page by itself as part of Post Condition
*   
 */

test("Using browser fixtures in Ebay ", async ({ browser }) => {
    test.setTimeout(1200000);
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.ebay.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);

    const searchTextBox = page.getByLabel("Search for anything");
    await searchTextBox.clear();
    await searchTextBox.fill("IPhone");

    const selectCatagory = page.getByLabel("Select a category for search");
    await selectCatagory.selectOption("Cell Phones & Accessories");


    const submitBtn = page.locator("#gh-search-btn");
    await submitBtn.click();
    await page.waitForTimeout(10000);
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect(isSearchResult).toBeTruthy();
    const resultValue = await searchResults.textContent();
    console.log("Result Text is : " + resultValue);
    await page.close();
    await browserContext.close();
})

test("Using browsercontext fixtures in Ebay ", async ({ context }) => {
    test.setTimeout(1200000);
    const page = await context.newPage();
    await page.goto("https://www.ebay.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);

    const searchTextBox = page.getByLabel("Search for anything");
    await searchTextBox.clear();
    await searchTextBox.fill("IPhone");

    const selectCatagory = page.getByLabel("Select a category for search");
    await selectCatagory.selectOption("Cell Phones & Accessories");


    const submitBtn = page.locator("#gh-search-btn");
    await submitBtn.click();
    await page.waitForTimeout(10000);
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect(isSearchResult).toBeTruthy();
    const resultValue = await searchResults.textContent();
    console.log("Result Text is : " + resultValue);
    await page.close();

})

test.only("Using page fixtures in Ebay ", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://www.ebay.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);

    const searchTextBox = page.getByLabel("Search for anything");
    await searchTextBox.clear();
    await searchTextBox.fill("IPhone");

    const selectCatagory = page.getByLabel("Select a category for search");
    await selectCatagory.selectOption("Cell Phones & Accessories");


    const submitBtn = page.locator("#gh-search-btn");
    await submitBtn.click();
    await page.waitForTimeout(10000);
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect(isSearchResult).toBeTruthy();
    const resultValue = await searchResults.textContent();
    console.log("Result Text is : " + resultValue);

}) 