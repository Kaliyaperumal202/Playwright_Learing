
import { test,expect } from "@playwright/test"
import fs from "fs"
import XLSX from "xlsx"

/**
 * Session Expiry Scenario - Assume application expiry time is 30 mins validate it
 * =======================
 * 1. Login to an application
 * 2. Be ideal for 29 mins and validate the session expiry
 * 3. Be ideal for 2 more mins and check you get the session expiry screen
 */

  
test(`Session Expiry validation after 30 mins`,async({page})=>{
    test.setTimeout(600000);
   await page.goto("https://www.ebay.ca/"); 
   const title = await page.title();
   console.log("Title is : "+title); 
   const url =  page.url();
   console.log("Url is : "+url); 
   await page.clock.fastForward("29:00"); // Browser is advancing the time for 29 mins
   await expect(page.getByTestId('session-expired')).toBeHidden();
   await page.clock.fastForward("02:00");
   await expect(page.getByTestId('session-expired')).toBeVisible();
   /**
    * 
    */
   await page.clock.setSystemTime('1947-08-15');
})

 