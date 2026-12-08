

import { test, chromium } from "@playwright/test"


/**
 *Wait Hierarchy
 ===============
 1. Global Timeout --> The timeout for the complete Test Suite to complete. --> No limit
 2. Project Timeout --> It is binded to the project execution like Chromium,Firefox and Safari --> No limit
 3. Test Timeout --> The timeout for the specific Test to be complete. The default time is 30 Sec
 4. Action Timeout --> The timeout for the specific action to be complete.The default time is 30 Sec
 5. Expect Timeout --> The timeout for an Assertion to be complete. The default time is 5 sec.
 6. Navigation Timeout --> The timeout for the navigation to be completed. The default time is 30 Sec

 testTimeout = 10000
 actionTimeout = 11000
 navigationTimeout = 150000 
 *      
 */

test("Test Timeout - Handling the navigation timeout in Ebay ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.ebay.com/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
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
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Handling Action timeout in Herokuapp ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    const removeBtn = page.getByRole('button', { name: 'Remove' });
    await removeBtn.click();

    const removeMsg = page.locator("p#message");
    const removeMsgText = await removeMsg.textContent(
        {
            timeout: 10000
        }
    );
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Navitation timeout in Herokuapp ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    page.setDefaultNavigationTimeout(60000);
    /**
     * This setting will change the default maximum navigation time for the following methods and related shortcuts:
 
 page.goBack([options])
 page.goForward([options])
 page.goto(url[, options])
 page.reload([options])
 page.setContent(html[, options])
 page.waitForNavigation([options])
 page.waitForURL(url[, options])
     */
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    const removeBtn = page.getByRole('button', { name: 'Remove' });
    await removeBtn.click();

    const removeMsg = page.locator("p#message");
    const removeMsgText = await removeMsg.textContent(
        {
            timeout: 10000
        }
    );
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
