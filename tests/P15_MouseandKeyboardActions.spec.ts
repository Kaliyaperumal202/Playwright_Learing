
import { test,chromium, expect } from "@playwright/test"


/**
* Mouse and Keyboard Actions
*/

test("Handling the frame  ",async()=>{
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
   await page.goto("https://testautomationpractice.blogspot.com/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   await expect(page).toHaveTitle(title);
   const url =  page.url();
   console.log("Url is : "+url);
   const dataPickerTextBox = page.locator("#datepicker");
   await dataPickerTextBox.click({
      button: 'left'
   })
   await page.waitForTimeout(2000);
   await dataPickerTextBox.press('Enter');
   await page.waitForTimeout(2000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
