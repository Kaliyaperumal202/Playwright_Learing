import { test, chromium } from "@playwright/test"
/**
 * selectOption()
 * selectOption() method is perferred for the tag which has select tag in it
 * select() method bydefault will select based on visble test, and if requried we can use the value attribute or index
 */


test("Handling the dripdown with diff properties in Ebay", async () => {
    test.setTimeout(40000);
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
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
//=========================================

test("Handling the dropdown with using  value or index in Ebay", async () => {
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
    await selectCatagory.selectOption(
        {
            value: '15032'
            //index:0

        });

    const submitBtn = page.locator("#gh-search-btn");
    await submitBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
