

import { test, chromium, expect } from "@playwright/test"


/**
* Handling downloading the file can be performed using 1 ways
*  - We can handle it using Event listener
*/

test("We can handle it using Event listener  ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });


    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        }
    );
    const page = await browserContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/download", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const [fileDownloader] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("//a[text()='Credo.png']").click()
    ])

    const defaultName = fileDownloader.suggestedFilename();
    console.log("Default file name is : " + defaultName);
    await fileDownloader.saveAs('./download/' + defaultName);
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
