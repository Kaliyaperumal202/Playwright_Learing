
import { test, chromium } from "@playwright/test"

/**
* selectOption()
*     - selectOption() method is preferred for the tag which has select tag in it.
*     - selectOption() method bydefault will select based on visible test, and if required 
*       we can use the value attribute or index.
 */

test("Launch Persistance in Ebay ", async () => {
    test.setTimeout(40000);
    const browserContext = await chromium.launchPersistentContext("./session", {
        headless: false
    })
    const page = browserContext.pages()[0];
    await page.goto("https://login.salesforce.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    const userName = page.locator("#username");
    await userName.clear();
    await userName.fill("mathan@credosystemz.sanbox");

    const loginBtn = page.locator("#Login");
    await loginBtn.click();

    const password = page.locator("#password");
    await password.clear();
    await password.fill("Mylearning$9");

    await loginBtn.click();

    await page.waitForTimeout(30000);
    await page.close();
    await browserContext.close();
// brower is og
})
