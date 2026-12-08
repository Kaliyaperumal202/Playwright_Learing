import {test,chromium, expect} from "@playwright/test"


/**
*  Test Hooks Annotation in playwright
* =============================
* test.beforeEach --> Before Each will get execute before each test of Test Suite
* test.afterEach --> After Each will get execute after each test of Test Suite
* test.beforeAll --> Before All is binded to the worker it will get execute before all the test of Test Suite
* test.afterAll --> After All  is binded to the worker  it will get execute after all the test of Test Suite
* 
* Note : Hooks will not execute for test.skip cases
* Note : beforeAll() and afterAll() is binded to the worker(thread).
* If I am running the program using only one worker, then each describe block is considered to be isolated test.
* But  beforeAll() and afterAll() will be executing only once combined of all groups until all the test 
* are passed.
* 
* Note 1 : To make test framework works we should use inbuild fixture
* 
* Note 2: With latest version 1.59.1 The worker is binded to the describe until a test fails. When the test fails
* it will create a new worked which will trigger beforeAll() again.
* 
* If a test fails inside a describe block, Playwright may start a new worker process to continue executing the 
* remaining tests. Since beforeAll() is scoped to the worker, it will execute again in the new worker before the
*  remaining tests run.

It is not simply because the test is inside a describe block. The real reason is worker restart after a failure.

Scope of Hooks
==============
1. Global Scope Hooks
2. Describe Scope Hooks
 */

test.beforeAll(async()=>{
   console.log("Before All --> This is present in the global scope and it will get executed before all describe block")
})

test.afterAll(async()=>{
   console.log("After All --> This is present in the global scope and it will get executed after all describe block")
})


test.beforeEach(async()=>{
   console.log("Before Each --> This is present in the global scope and it will get executed before each test presence in the describe block")
})

test.afterEach(async()=>{
   console.log("After Each --> This is present in the global scope and it will get executed after each test presence in the describe block")
})

 
test.describe("Herooku App Testing",()=>{

 test.beforeAll(async()=>{
   console.log("Before All --> This is present in the local scope of describe 1 and it will get executed before the current describe block")
})

test.afterAll(async()=>{
   console.log("After All --> This is present in the local scope of describe 1 and it will get executed after the current describe block")
})


test.beforeEach(async()=>{
   console.log("Before Each --> This is present in the local scope and it will get executed before each test presence in the current describe block")
})

test.afterEach(async()=>{
   console.log("After Each --> This is present in the local scope and it will get executed after each test presence in the current describe block")
})

    
    test("We can directly inject the file path in to the DOM  ",async()=>{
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
       await page.goto("https://the-internet.herokuapp.com/upload",{
          timeout: 10000,
          waitUntil: 'domcontentloaded'
       });
       const title = await page.title();
       console.log("Title is : "+title);  
       await expect(page).toHaveTitle(title);
       const url =  page.url();
       console.log("Url is : "+url);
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
    
    test("We can handle it using Event listener  ",async()=>{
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
       await page.goto("https://the-internet.herokuapp.com/upload",{
          timeout: 10000,
          waitUntil: 'domcontentloaded'
       });
       const title = await page.title();
       console.log("Title is : "+title);  
       await expect(page).toHaveTitle(title);
       const url =  page.url(); 
       console.log("Url is : "+url);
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

test.describe("Ebay Product Search ",()=>{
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
})
