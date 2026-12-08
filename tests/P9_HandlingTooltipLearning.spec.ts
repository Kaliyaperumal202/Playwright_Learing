
import { test,chromium } from "@playwright/test"


/**
 *   Tool tip learning
 */

test("Handling tool tip ",async()=>{
   test.setTimeout(40000);
   const browser = await chromium.launch({
      headless: false
   });
   const browserContext = await browser.newContext();
   const page = await browserContext.newPage();
   await page.goto("https://practice.expandtesting.com/tooltips",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   const url =  page.url();
   console.log("Url is : "+url);
   await page.waitForTimeout(3000);
   const buttonTooltip = page.getByRole('button',{name: 'Tooltip on bottom'});
   await buttonTooltip.hover();
   const toolTipMsg = page.locator("//div[text()='Tooltip on bottom']");
   const retriveMsg = await toolTipMsg.textContent();
   console.log(retriveMsg);
   await page.waitForTimeout(3000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
