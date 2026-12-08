
import { test,chromium, expect } from "@playwright/test"


/**
 * Mouse Slider Actions
 */

test("Handling Slider action using use X-Y coordinat  ",async()=>{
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
   await page.goto("https://jqueryui.com/slider/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   await expect(page).toHaveTitle(title);
   const url =  page.url();
   console.log("Url is : "+url);
   const demoFrame = page.frameLocator("css=.demo-frame");
   const slider = demoFrame.locator("div#slider");
   const mover = demoFrame.locator("div#slider > span");
   const sliderBox = await slider.boundingBox();
   if(sliderBox) {
      const startX = sliderBox.x + sliderBox.width/2;
      const startY = sliderBox.y;
      await mover.hover();
      await page.mouse.down();
      await page.mouse.move(startX,startY);
      await page.mouse.up();
   }
   await page.waitForTimeout(2000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
