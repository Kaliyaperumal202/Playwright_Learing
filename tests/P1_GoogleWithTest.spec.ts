/**
 * playWright hier key
 * ============
 * Browser tye --->Browser ---> BrowserContext ----> page
 * BrowserEngine ---> process ----> profile----> tab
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

import { chromium, test, webkit, firefox } from "@playwright/test"



test("Navigate to google in chromium and validate the title", async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.google.com/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Navigate to google in webkit and validate the title", async () => {
    const browser = await webkit.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.google.com/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Navigate to google in firefox and validate the title", async () => {
    const browser = await firefox.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.google.com/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    await page.close();
    await browserContext.close();
    await browser.close();
})

