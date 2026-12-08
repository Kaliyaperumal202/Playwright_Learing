/**
 * playWright hier key
 * ============
 * Browser tye --->Browser ---> BrowserContext ----> page
 * note : we should have only one browser Type and beowser, but we can create  mulitple browser context using browser
 * process and we can create multiple page from the browser context
 * ------------arctech------
 * Browser type ---> FACTORY OR TEMPLATE
 * Browser ----> Running instance of Browser
 * BrowserContext ---->incognito or isolated profile
 * page---> Actual Tab
 * 
 * step to followed 
 * ===========
 * -Import the Browser type 
 *  -Lanuch the browser type
 * -create a broswer context
 * -create a page
 * -interact to a page 
 * 
 */

import { chromium, test} from "@playwright/test"


test("Navigate to google in chromium and validate the title", async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext1 = await browser.newContext();
    const page1 = await browserContext1.newPage();
    await page1.goto("https://www.google.com/");
    const title1 = await page1.title();
    console.log("Title 1 is :" + title1);
    const url1 = page1.url();
    console.log("Url1 is :" + url1);
    const page2 = await browserContext1.newPage();
    await page2.goto("https://playwright.dev/");
    const title2 = await page2.title();
    console.log("Title 2 is :" + title2);
    const url2 = page2.url();
    console.log("Url1 is :" + url1);
    await page1.close();
    await page2.close();

    const browserContext2 = await browser.newContext();
    const page3 = await browserContext1.newPage();
    await page3.goto("https://www.ebay.com/");
    const title3 = await page3.title();
    console.log("Title 3 is :" + title3);
    const url3 = page3.url();
    console.log("Url3 is :" + url3);
    await browserContext2.close();
    await browserContext1.close();
    await browser.close();
})

