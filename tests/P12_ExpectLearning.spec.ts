

import { test, chromium, expect } from "@playwright/test"


/**
* Assertion
* =========
* It is used to validate the actual vs exected
* There are 2 types of Assetions
* 1. Hard Assertion --> When Hard Assertion failed then it will terminate and fail the test and move on to next test.
* 2. Soft Assertion --> When Soft Assertion failed then it will complete the current test and fail the test 
*    and move on to next test.
* 
* Expect()
* =======
* Expect can be parrt of each phase
* Page --> toValidateurl,tovalidatetitle
* Visibility --> tobe visible,tobehidden
*/

test("Learning hard assertion in Page Level  ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });

    /**
     * To handle the HTTP Errors we need to enable "ignoreHTTPSErrors" property binded to the context
     */
    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        }
    );
    const page = await browserContext.newPage();
    await page.goto("https://uitestingplayground.com/dynamictable", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    /**
     * Performing hard assertion in Page Title
     */

    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    /**
     * Hard Assersion for Partial URL Validation
     */

    await expect(page).toHaveURL(/dynamictable/);
    const rowHeading = page.locator("(//div[@role='table']//div[@role='rowgroup'])[1]");
    console.log(await rowHeading.allTextContents());
    console.log("*************Capturing Body***************");
    const rowList = page.locator("(//div[@role='table']//div[@role='rowgroup'])[2]/div");
    /**
     * Hard Asserstion to validate with WebElements
     */
    await expect(rowList).toHaveCount(4);

    const rowIsVisible = await rowList.nth(0).isVisible();
    expect(rowIsVisible).toBeTruthy();
    for (let index = 0; index < await rowList.count(); index++) {
        const eachRowFromList = rowList.nth(index);
        const columnList = eachRowFromList.locator("xpath=/span");
        let formatCellValue = "";
        for (let index = 0; index < await columnList.count(); index++) {
            const eachColumnList = columnList.nth(index);
            const cellValue = await eachColumnList.textContent();
            formatCellValue = formatCellValue + cellValue + " | ";

        }
        console.log(formatCellValue);
    }
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Learning soft assertion in Page Level  ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });

    /**
     * To handle the HTTP Errors we need to enable "ignoreHTTPSErrors" property binded to the context
     */
    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        }
    );
    const page = await browserContext.newPage();
    await page.goto("https://uitestingplayground.com/dynamictable", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    /**
     * Performing hard assertion in Page Title
     */

    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    /**
     * Hard Assersion for Partial URL Validation
     */

    await expect(page).toHaveURL(/dynamictable/);
    const rowHeading = page.locator("(//div[@role='table']//div[@role='rowgroup'])[1]");
    console.log(await rowHeading.allTextContents());
    console.log("*************Capturing Body***************");
    const rowList = page.locator("(//div[@role='table']//div[@role='rowgroup'])[2]/div");
    /**
     * Hard Asserstion to validate with WebElements
     */
    await expect(rowList).toHaveCount(4);

    const rowIsVisible = await rowList.nth(0).isVisible();
    /**
     * Soft Assersion
     */
    expect.soft(rowIsVisible).toBeFalsy();
    for (let index = 0; index < await rowList.count(); index++) {
        const eachRowFromList = rowList.nth(index);
        const columnList = eachRowFromList.locator("xpath=/span");
        let formatCellValue = "";
        for (let index = 0; index < await columnList.count(); index++) {
            const eachColumnList = columnList.nth(index);
            const cellValue = await eachColumnList.textContent();
            formatCellValue = formatCellValue + cellValue + " | ";

        }
        console.log(formatCellValue);
    }
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

