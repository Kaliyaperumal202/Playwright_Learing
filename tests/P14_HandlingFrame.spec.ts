import { test, chromium, expect } from "@playwright/test"
/**
 *frame or iframe 
 ==============
 *if we  
 */



test(" Handling the frame", async () => { // action time out
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });

    /**
     * to handle the HTTP errors we need to enable "ignoreHTTPSErrors property binded to the context"
     */
    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        });

    const page = await browserContext.newPage();
    await page.goto("https://www.testmuai.com/selenium-playground/iframe-demo/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });

    const title = await page.title();
    console.log("Title is :" + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is :" + url);
    const frameLocator = page.frameLocator("#iFrame1");
    const textInsideFrame = frameLocator.locator("//div[text()='your content.']");
    await textInsideFrame.fill("This  is a program to handle Frames")
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

//=================================================
test(" Handling the anothor frame", async () => { // action time out
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });

    /**
     * to handle the HTTP errors we need to enable "ignoreHTTPSErrors property binded to the context"
     */
    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        });

    const page = await browserContext.newPage();
    await page.goto("https://www.testmuai.com/selenium-playground/nested-frames/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });

    const title = await page.title();
    console.log("Title is :" + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is :" + url);
    const bottomParentFrame = page.frameLocator('frame-bottom');
    const childMiddleFrame = bottomParentFrame?.frameLocator("//frame[@name='frame-middle']");
    const middleText = await childMiddleFrame?.locator("xpath=//body").textContent();
    console.log("Middle Text is :" + middleText);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})