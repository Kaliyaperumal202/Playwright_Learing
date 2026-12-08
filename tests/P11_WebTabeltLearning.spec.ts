

import { test, chromium } from "@playwright/test"


/**
 *   Handling the WebTable
 */

test("Get value from Webtables ", async () => {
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
    const url = page.url();
    console.log("Url is : " + url);
    const rowHeading = page.locator("(//div[@role='table']//div[@role='rowgroup'])[1]");
    console.log(rowHeading.allTextContents());
    console.log("*************Capturing Body***************");
    const rowList = page.locator("(//div[@role='table']//div[@role='rowgroup'])[2]/div");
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
