
import { test, chromium, expect } from "@playwright/test"

/**
* Recording video in .webm
* ========================
*  There are 2 options to generate the video
*     1. Using playwright.config.ts  --> video will be generated when we use an in-build fixture
*     2. We can generate the video programmatically and attach it to the inbuild report (It is binded to the
*        context level )
 */

test("Generate Video based on playwright.config.ts in Ebay ", async ({ context }) => {
    test.setTimeout(120000);
    const page = await context.newPage();
    await page.screencast.start({
        path: 'screencasting/ebayScreenCasting.webm',
        size: {
            width: 1200,
            height: 800
        }
    });

    const disposal = await page.screencast.showActions({
        position: 'top-right',
        fontSize: 24,
        duration: 1000
    })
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
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect(isSearchResult).toBeTruthy();
    await page.waitForTimeout(3000);
    await disposal.dispose();
    await page.screencast.stop();
    await page.close();

})

test("Generate Video based on customized location in Ebay ", async ({ browser }) => {
    test.setTimeout(120000);
    const context = await browser.newContext({
        recordVideo: {
            dir: 'video/'
        }
    })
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
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect(isSearchResult).toBeTruthy();
    console.log(isSearchResult);
    await page.waitForTimeout(3000);
    await page.close();
    await context.close();

})

test.only("Generate Video based on customized location and attach it to the report in Ebay ", async ({ browser }) => {
    test.setTimeout(120000);
    const context = await browser.newContext({
        recordVideo: {
            dir: 'video/'
        }
    })
    const page = await context.newPage();
    const video = page.video();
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
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    await page.waitForSelector("(//h1[@id='srp-results-heading']/span)[1]");
    const isSearchResult = await searchResults.isVisible();
    expect.soft(isSearchResult).toBeTruthy();
    console.log(isSearchResult);
    await page.waitForTimeout(3000);

    if (video) {
        const videoPath = await video.path();
        console.log("Video path is : " + videoPath);
        test.info().attach("EbayRecording",
            {
                path: videoPath,
                contentType: 'video/webm'
            }
        )
    }

    await page.close();
    await context.close();

})
