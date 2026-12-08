
import { test, chromium, expect } from "@playwright/test"


/**
*
* Shadow DOM
* ==========
* If we need to encapsulate one or few elements, then instead using iFrame we can use Shadow dom
* 
* Types:
*     - Open Shadow dom (99%)
*     - Closed Shadow dom
* 
* Note: The element presence inside the shadow dom can only be located using CSS. 
*       Playwright bydefault will handle the element presence inside the shadow dom
*/

test("Handling the shadow dom  ", async () => {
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
   await page.goto("https://www.testmuai.com/selenium-playground/shadow-dom/", {
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : " + title);
   await expect(page).toHaveTitle(title);
   const url = page.url();
   console.log("Url is : " + url);
   const userName = page.locator("css=input[placeholder='Name']");
   await userName.fill("Mathann");
   const email = page.locator("css=input[placeholder='Email']");
   await email.fill("credo@email.com");
   await page.waitForTimeout(3000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
