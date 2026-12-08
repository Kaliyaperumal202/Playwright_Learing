
import { test,chromium, expect } from "@playwright/test"

/**

* Trace Viewer :
* ===========
* It is a powerful tool in pw will allow to capture the screen and network informations which is really helpful for
* debugging.
* It includes screenshot,DOM snapshot and corresponding network activity.
* 
* To generate the Trace Viewer
* 1. Playwright.config.ts
* 2. From the command prompt
*    npx playwright test --trace on
* 3. Pragrammatically
*   
 */

test("Generate Trace viewer based on playwright.config.ts in Ebay ",async( {context})=>{
    test.setTimeout(120000);
   const page = await context.newPage();
   await page.goto("https://www.ebay.com/");
   const title = await page.title();
   console.log("Title is : "+title);
   const url =  page.url();
   console.log("Url is : "+url);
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

test("Generate Trace viewer programmatically in Ebay ",async( {context})=>{
   await context.tracing.start({ 
      screenshots: true
   })
    test.setTimeout(120000);
   const page = await context.newPage();
   await page.goto("https://www.ebay.com/");
   const title = await page.title();
   console.log("Title is : "+title);
   const url =  page.url();
   console.log("Url is : "+url);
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
   await context.tracing.stop({
      path: 'tracing/ebayProgrammaticallyTraced.zip'
   });

   await test.info().attach('trace',{
      path: 'tracing/ebayProgrammaticallyTraced.zip',
      contentType: 'application/zip'
   })
   await context.close();
})
