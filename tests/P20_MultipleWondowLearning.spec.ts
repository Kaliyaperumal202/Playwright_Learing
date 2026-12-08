
import { test, chromium, expect } from "@playwright/test"


/**
* Switching between the windows in playwright, we are going to handle it using promise.all() method
*
*/

test("Switching between difference tab or windows  ", async () => {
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
    await page.goto("https://www.hdfc.bank.in/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const carLoan = page.locator("xpath=//a[text()='Car Loan']");
    const [carLoanPage] = await Promise.all([
        page.waitForEvent("popup"),
        carLoan.click()
    ]);

    console.log("Car Page Title is : " + await carLoanPage.title());

    const [businessLoanPage] = await Promise.all([
        carLoanPage.waitForEvent("popup"),
        carLoanPage.locator("xpath=//a[text()='Business Loan']").click()
    ]);
    console.log("Business Page Title is : " + await businessLoanPage.title());
    await page.bringToFront();
    console.log("Home Page Title is : " + await page.title());

    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
