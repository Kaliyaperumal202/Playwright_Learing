
import { test, chromium, expect } from "@playwright/test"
/**
 * Alert 
 * alert in not part of DOM
 * we can handle the alert in 2 ways 
 *  using inbuild Listener (preffered)
 * using promise
 */


test(" Handling Alert ,confirm , program", async () => { // action time out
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
    await page.goto("https://uitestingplayground.com/alerts", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });

    const title = await page.title();
    console.log("Title is :" + title);
    /**
     * performing hard assertion in pagge Title
     */

    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is :" + url);

    /**
     * event Listener to handle Alert ,confirm and prompt
     */
    page.on('dialog', async (alert) => {
        await page.waitForTimeout(2000);
        console.log("Alert Msg is:" + alert.message());
        await alert.accept();
    })
    const alertBtn = page.locator("#alertButton");
    await alertBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

//==========================================================================================



test(" Handling the prompt", async () => { // action time out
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
    await page.goto("https://uitestingplayground.com/alerts", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });

    const title = await page.title();
    console.log("Title is :" + title);
    /**
     * performing hard assertion in pagge Title
     */

    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is :" + url);

    /**
     * event Listener to handle Alert ,confirm and prompt
     */
    page.on('dialog', async (alert) => {
        await page.waitForTimeout(2000);
        console.log("Alert Msg is:" + alert.message());
        await alert.accept("dogs");
    })
    const alertBtn = page.locator("#promtButton");
    await alertBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})





