import { test, chromium, expect } from "@playwright/test"

/**
 Tagging: 
  Using Tag we can execute the specific test cases inside multiple groups
  There are 2 ways for Tag
  1. We can use tag inside test function.
  2. We can use tag inside describe block

  Sntax : tag should have @ symbol

  npx playwright test tests/P29_TagLearning.spec.ts --grep '@Story123'
  npx playwright test tests/P29_TagLearning.spec.ts --grep '@Smoke' --grep-invert '@Regression'  --> It will match the @smoke 
  but skip the @Regression
  npx playwright test tests/P29_TagLearning.spec.ts  --grep-invert '@Regression'  --> It will pick all the tag except @Regression
  npx playwright test tests/P29_TagLearning.spec.ts  --grep "@smoke|@Regression" --> It will pick either @smoke or @Sanity
 */

test.beforeAll(async () => {
    console.log("Before All --> This is present in the global scope and it will get executed before all describe block")
})

test.afterAll(async () => {
    console.log("After All --> This is present in the global scope and it will get executed after all describe block")
})


test.beforeEach(async () => {
    console.log("Before Each --> This is present in the global scope and it will get executed before each test presence in the describe block")
})

test.afterEach(async () => {
    console.log("After Each --> This is present in the global scope and it will get executed after each test presence in the describe block")
})


test.describe("Herooku App Testing", { tag: '@First' }, () => {

    test.beforeAll(async () => {
        console.log("Before All --> This is present in the local scope of describe 1 and it will get executed before the current describe block")
    })

    test.afterAll(async () => {
        console.log("After All --> This is present in the local scope of describe 1 and it will get executed after the current describe block")
    })


    test.beforeEach(async () => {
        console.log("Before Each --> This is present in the local scope and it will get executed before each test presence in the current describe block")
    })

    test.afterEach(async () => {
        console.log("After Each --> This is present in the local scope and it will get executed after each test presence in the current describe block")
    })


    test("We can directly inject the file path in to the DOM  ", {
        tag: ['@Regression', '@Smoke']
    }, async () => {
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
        expect(isFileUploaded).toBeFalsy();
        await page.close();
        await browserContext.close();
        await browser.close();
    })

    test("We can handle it using Event listener  ", {
        tag: '@Smoke'
    }, async () => {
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

test.describe("Ebay Product Search ", {
    tag: '@Second'
}, () => {
    test("Generate Trace viewer based on playwright.config.ts in Ebay ", {
        tag: '@Smoke'
    }, async ({ context }) => {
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
