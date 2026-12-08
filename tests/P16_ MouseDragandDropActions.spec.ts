
import { test,chromium, expect } from "@playwright/test"


/**
 * Mouse Drag and Drop Actions
 */

test("Handling drag and drop action using dragTo method  ",async()=>{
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
   await page.goto("https://jqueryui.com/droppable/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   await expect(page).toHaveTitle(title);
   const url =  page.url();
   console.log("Url is : "+url);
   const demoFrame = page.frameLocator("css=.demo-frame");
   const draggable = demoFrame.locator("#draggable");
   const droppable = demoFrame.locator("#droppable");
   await draggable.dragTo(droppable);
   await page.waitForTimeout(2000);
   await page.close();
   await browserContext.close();
   await browser.close();
})

test("Handling drag and drop action using individual methods  ",async()=>{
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
   await page.goto("https://jqueryui.com/droppable/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   await expect(page).toHaveTitle(title);
   const url =  page.url();
   console.log("Url is : "+url);
   const demoFrame = page.frameLocator("css=.demo-frame");
   const draggable = demoFrame.locator("#draggable");
   
   await draggable.hover();
   await page.mouse.down()
   const droppable = demoFrame.locator("#droppable");
   await droppable.hover();
   await page.mouse.up();
   await page.waitForTimeout(2000);
   await page.close();
   await browserContext.close();
   await browser.close();
})

test("Handling drag and drop action using use X-Y coordinat  ",async()=>{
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
   await page.goto("https://jqueryui.com/droppable/",{
      timeout: 10000,
      waitUntil: 'domcontentloaded'
   });
   const title = await page.title();
   console.log("Title is : "+title);  
   await expect(page).toHaveTitle(title);
   const url =  page.url();
   console.log("Url is : "+url);
   const demoFrame = page.frameLocator("css=.demo-frame");
   const draggable = demoFrame.locator("#draggable");
   const droppable = demoFrame.locator("#droppable");
   const dragBox = await draggable.boundingBox();
   const dropBox = await droppable.boundingBox();
   console.log(`X- Cooordinate is ${dragBox?.x} and Y-Coordinate is ${dragBox?.y} and 
      height is ${dragBox?.height} and width is ${dragBox?.width}.`);

   console.log(`X- Cooordinate is ${dropBox?.x} and Y-Coordinate is ${dropBox?.y} and 
      height is ${dropBox?.height} and width is ${dropBox?.width}.`);
   if(dragBox && dropBox){
         await page.mouse.move(dragBox.x + dragBox.width/2,dragBox.y + dragBox.height/2);
         await page.mouse.down();
         await page.mouse.move(dropBox.x + dropBox.width/2,dropBox.y + dropBox.height/2);
         await page.mouse.up();
      }
   await page.waitForTimeout(2000);
   await page.close();
   await browserContext.close();
   await browser.close();
})
