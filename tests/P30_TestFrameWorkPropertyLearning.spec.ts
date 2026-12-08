import { test, chromium, expect } from "@playwright/test"


/**
*  Test Annotation in playwright
* =============================
*
*  - test.only --> It will mark the test to be execute, which mean it will ignore all the test case from spec file.
* From 1.59 they allow to
*    provide morethan one test as test.only
*  - test.skip --> Skip this test case as part of execution alone.
*  - test.fail --> Will fail the test 
*  - test.slow --> This test will run slowly by increasing the timeout for 3 times morethan usual.90 sec 
*    is the test timeout.
*  - test.describe --> It is same as Grouping. When we need to group the multiple test for better organization.
*  command to execute the grouping test case
* npx playwright test tests/P27_TestAnnotation.spec.ts --headed --grep 'Group A'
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