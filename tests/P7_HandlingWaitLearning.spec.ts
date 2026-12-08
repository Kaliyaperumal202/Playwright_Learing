
import { test, chromium } from "@playwright/test"


/**
 * Diff Wait statements
 * ====================
 * Browser,Browsertype and Context not having any inbuild wait
 * 1. Auto wait (Implicit wait) --> Most powerful in PW
 *      Auto wait is applicable   for action level and it is not for all the actions
 *       - Element Attached
 *       - Vissible
 *       - Enable
 *       - stable
 * 2. Explicit Wait
 *      - Locator (Preferable)
 *          locator.waitFor({state: "attached"})
 *          locator.waitFor({state: "visible"})
 *          locator.waitFor({state: "enable"})
 *          locator.waitFor({state: "stable"})
 * Advantage of Locator
 * ==================
 * 1.Auto-Retry mechanism is there in locator waitFor method, if the condition is not met it will retry until 
 *   the timeout is reached. 
 * 2. No stale element exception is there in locator waitFor method, if the element is detached and attached again 
 *    it will retry until the timeout is reached.
 * 3. It is more efficient than page waitFor method, because it is specific to the element and it will not 
 *    wait for the entire page to load.
 * 4. It is more reliable than page waitFor method, because it is specific to the element and it will not wait for
 *    the entire page to load.
 * 5. It is more faster than page waitFor method, because it is specific to the element and it will not wait for 
 *    the entire page to load.
 *      - Page
 *          - waitForSelector  
 *          - waitForURL
 *          - waitForNavigation
 *          - waitForRequest
 *          - waitForResponse
 *          - waitForTimeout
 *          - waitForFunction
 *          - waitForEvent
 *  Dis Advantage of Page Wait Methods
 *   ==============================  
 * 1. No Auto-Retry mechanism is there in page waitFor method, if the condition is not met it will not retry until 
 *    the timeout is reached. 
 * 2. Stale element exception is there in page waitFor method, if the element is detached and attached again
 *      
 */

test("Handling the navigation timeout in Ebay ", async () => {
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

test("Handling the Auto wait for Click action in Herokuapp ", async () => {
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

    const addBtn = page.getByRole('button', { name: 'Add' });
    await addBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Handling the Auto wait for Text Content action in Herokuapp ", async () => {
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
    const removeMsgText = await removeMsg.textContent();
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Handling the Auto wait for AllTextContent action in Herokuapp ", async () => {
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
    const removeMsgText = await removeMsg.allTextContents();
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Handling the  AllTextContent failure using explicit wait methods action in Herokuapp ", async () => {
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
    await removeMsg.waitFor({
        state: 'visible'
    })
    const removeMsgText = await removeMsg.allTextContents();
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Handling the  AllTextContent failure using page wait methods action in Herokuapp ", async () => {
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
    await page.waitForSelector("p#message");
    const removeMsg = page.locator("p#message");
    const removeMsgText = await removeMsg.allTextContents();
    console.log(removeMsgText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
