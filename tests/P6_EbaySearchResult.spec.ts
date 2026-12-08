
import { test, chromium } from "@playwright/test"


test("Handling the search Result list  in Ebay", async () => {

    test.setTimeout(120000);

    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.ebay.com/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);


    const searchTextBox = page.getByLabel("Search for anything");
    await searchTextBox.clear();
    await searchTextBox.fill("iPhone");

    const selectCatagory = page.getByLabel("Select a category for search");
    await selectCatagory.selectOption("Cell Phones & Accessories");

    const submitBtn = page.locator("#gh-search-btn");
    await submitBtn.click();
    await page.waitForTimeout(20000);
    const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
    const resultValue = await searchResults.textContent();
    console.log("Result text is :+resultValue");
    const resultList = page.locator("//ul[@class='srp-result srp-list clearfix']/li[@class='s-card-horizonal s-card--pagination-below]");
    const totalListCount = await resultList.count();
    console.log("Total Search result list count is : " + totalListCount);
    if (totalListCount > 0) {
        for (let index = 0; index < totalListCount; index++) {
            const productList = resultList.nth(index);
            const linkNameLocator = productList.locator("//a[@class='s-card_link']@class='su-styled-text primary default']");
            const productNameText = await linkNameLocator.textContent(); //----> playwright  result syntax textcontent()
            console.log("product Name is " + productNameText);
        }
    } else {
        console.log("No Result Found");

    }

    await page.close();
    await browserContext.close();
    await browser.close();
})
