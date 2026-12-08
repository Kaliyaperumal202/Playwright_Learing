

import { test,chromium } from "@playwright/test"


/**
 *   Handling the List Box
 */

test("Get all the Listbox values ",async()=>{
   test.setTimeout(40000);
   const browser = await chromium.launch({
      headless: false
   });
   const browserContext = await browser.newContext();
   const page = await browserContext.newPage();
   await page.goto("https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   const url =  page.url();
   console.log("Url is : "+url);
   const listOfElements = page.locator("//ul[@id='ss_imp_list']/li");
   for (let index = 0; index < await listOfElements.count(); index++) {
      const eachListelement = listOfElements.nth(index);
      console.log(await eachListelement.textContent());
      
   }
   await page.waitForTimeout(3000);
   await page.close();
   await browserContext.close();
   await browser.close();
})

test("Perform action on List values ",async()=>{
   test.setTimeout(40000);
   const browser = await chromium.launch({
      headless: false
   });
   const browserContext = await browser.newContext();
   const page = await browserContext.newPage();
   await page.goto("https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   const url =  page.url();
   console.log("Url is : "+url);
   const listOfElements = page.locator("//ul[@id='ss_imp_list']/li");
   await listOfElements.nth(5).click();
   const notImpBtn = page.getByRole('button',{name: 'Not Important'});
   await notImpBtn.click();
   const listNotImp = page.locator("//ul[@id='ss_unimp_list']/li");
   if(await listNotImp.count() > 0){
      console.log("Not important button is working as expected.")
   }
   await page.waitForTimeout(3000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
