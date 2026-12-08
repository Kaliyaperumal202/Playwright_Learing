
import { test, chromium, expect } from "@playwright/test"


/**
* Handling upload the file can be performed using 2 ways
*  - We can directly inject the file path in to the DOM
*     - setInputFiles() is preferred only when the input type is file
*  - We can handle it using Event listener
*/

test("We can directly inject the file path in to the DOM  ", async () => {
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
    await page.goto("https://the-internet.herokuapp.com/upload", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const fileUpload = page.locator("#file-upload");
    await fileUpload.setInputFiles("./upload/Dogs.png");
    await page.waitForTimeout(3000);
    await page.locator("#file-submit").click();
    const isFileUploaded = await page.locator("xpath=//h3[text()='File Uploaded!']").isVisible();
    expect(isFileUploaded).toBeTruthy();
    await page.close();
    await browserContext.close();
    await browser.close();
})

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
    await page.goto("https://the-internet.herokuapp.com/upload", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator("#file-upload").click()
    ])

    await fileChooser.setFiles('./upload/Dogs.png');
    await page.waitForTimeout(3000);
    await page.locator("#file-submit").click();
    const isFileUploaded = await page.locator("xpath=//h3[text()='File Uploaded!']").isVisible();
    expect(isFileUploaded).toBeTruthy();
    await page.close();
    await browserContext.close();
    await browser.close();
})
