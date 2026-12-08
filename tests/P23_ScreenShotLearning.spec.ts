
import { test,chromium, expect } from "@playwright/test"

/**
* Taking Screenshhot
* ==================
* There are 2 ways to take the screenshot
*   - updating playwright.config.ts (Which will impact all the Test)
*   - Taking the screenshot programmatically
*  
* Note :
* 1. If we need to consider playwright.config.ts then the execution should start from cmd and not using playwright test
* 2. The cmd should be executed from the project root folder
* 
* We can take the screenshot in 3 mode
* 1. Visibility of Screen screenshot
* 2. Full page screenshot
* 3. Element screenshot.
*   
 */

test("Taking the screenshot by making changes to the playwright.config.ts in Ebay ",async()=>{
    test.setTimeout(1200000);
   const browser = await chromium.launch({
      headless: false
   });
   const browserContext = await browser.newContext();
   const page = await browserContext.newPage();
   await page.goto("https://www.ebay.com/");
   const title = await page.title();
   console.log("Title is : "+title);
   const url =  page.url();
   console.log("Url is : "+url);
   const ebayLogo = page.locator("#gh-logo");
   await ebayLogo.screenshot({
      path: 'snapshot/ebayLogo.png'
   })

   await page.screenshot({
      path: 'snapshot/ebayHomePage.png'
   });
   const searchTextBox = page.getByLabel("Search for anything");
   await searchTextBox.clear();
   await searchTextBox.fill("IPhone");

   const selectCatagory = page.getByLabel("Select a category for search");
   await selectCatagory.selectOption("Cell Phones & Accessories");
   

   const submitBtn = page.locator("#gh-search-btn");
   await submitBtn.click();
   await page.waitForTimeout(20000);
   await page.screenshot({
      path: 'snapshot/fullResultScreen.png',
      fullPage: true
   })
   const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
   const isSearchResult = await searchResults.isVisible();
   expect(isSearchResult).toBeTruthy();
   const resultValue = await searchResults.textContent();
   console.log("Result Text is : "+resultValue);

   const resultLists = page.locator("//ul[@class='srp-results srp-list clearfix']/li[@class='s-card s-card--horizontal s-card--pagination-below']");
   const totalListCount  = await resultLists.count();
   console.log("Total Search Result list count is : "+totalListCount);
   if(totalListCount > 0){
      for (let index = 0; index < totalListCount; index++) {
         const productList = resultLists.nth(index);
         const linkNameLocator = productList.locator("//a[@class='s-card__link']//span[@class='su-styled-text primary default']");
         const productNameText =  await linkNameLocator.textContent();
         console.log("Product Name is : "+productNameText);
      }
   }else{
      console.log("No Result Found");
   }
   await page.close();
   await browserContext.close();
   await browser.close();
})


test("Taking the screenshot programmatically using screenshot method presence in page in Ebay ",async()=>{
    test.setTimeout(1200000);
   const browser = await chromium.launch({
      headless: false
   });
   const browserContext = await browser.newContext();
   const page = await browserContext.newPage();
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
   await page.waitForTimeout(20000);
   const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
   const isSearchResult = await searchResults.isVisible();
   expect(isSearchResult).toBeFalsy();
   const resultValue = await searchResults.textContent();
   console.log("Result Text is : "+resultValue);

   const resultLists = page.locator("//ul[@class='srp-results srp-list clearfix']/li[@class='s-card s-card--horizontal s-card--pagination-below']");
   const totalListCount  = await resultLists.count();
   console.log("Total Search Result list count is : "+totalListCount);
   if(totalListCount > 0){
      for (let index = 0; index < totalListCount; index++) {
         const productList = resultLists.nth(index);
         const linkNameLocator = productList.locator("//a[@class='s-card__link']//span[@class='su-styled-text primary default']");
         const productNameText =  await linkNameLocator.textContent();
         console.log("Product Name is : "+productNameText);
      }
   }else{
      console.log("No Result Found");
   }
   await page.close();
   await browserContext.close();
   await browser.close();
})
