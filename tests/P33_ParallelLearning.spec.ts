import { test, chromium, expect } from "@playwright/test"


/**
 * playwright support by default running the test in parallel with 2 workers.
 * Executing the test in parallel can be done in 2 ways
 *  - playwright.config.ts
 *  - Using command prompt
 *  npx playwright test filename --worker=3 
 * 
 * Note:
 *  1. When we set 'fullyParallel' has true/false then by default pw will run with 2 workers
 *  2. When we run the multiple .spec.ts then the worker is mapped to the .spec.ts level
 *  3. When we set 'fullyParallel' has true and run the single .spec.ts or multiple .spec then the worker is 
 *     mapped to the test level
 *  4. Eventhough 'fullyParallel' has set to false and worker is set to "2" then 2 worker will be running in
 *     parallel .spec file level
 */

test.describe("Herooku App Testing", () => {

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

})

test.describe("Ebay Product Search ", () => {
    test("Generate Trace viewer based on playwright.config.ts in Ebay ", async ({ context }) => {
        test.setTimeout(120000);
        const page = await context.newPage();
        await page.goto("https://www.ebay.com/");
        const title = await page.title();
        console.log("Title is : " + title);
        const url = page.url();
        console.log("Url is : " + url);
        const searchTextBox = page.getByLabel("Search for anything");
        await searchTextBox.clear();
        await searchTextBox.fill("IPhone");

        const selectCatagory = page.getByLabel("Select a category for search");
        await selectCatagory.selectOption("Cell Phones & Accessories");
        const submitBtn = page.locator("#gh-search-btn");
        await submitBtn.click();
        const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
        await searchResults.waitFor({
            state: 'visible'
        })
        const isSearchResult = await searchResults.isVisible();
        expect(isSearchResult).toBeTruthy();
        await page.waitForTimeout(3000);
        await page.close();

    })
})