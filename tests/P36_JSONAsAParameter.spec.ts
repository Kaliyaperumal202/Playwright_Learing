
import { test,chromium,expect } from "@playwright/test"
import fs from "fs"

/**
 * Reading data from Json
 * To read the data from Json no external library is needed.
 * 
 *  Issue with importing fs : This error occurs because TypeScript does not recognize Node.js built-in modules like fs.
 * The fs package is a built-in Node.js module, but TypeScript needs Node type definitions to understand it.
 * 
 * Create tsconfig.json
 * {
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "types": ["node", "@playwright/test"],
    "esModuleInterop": true
  }
}
 * 
 * npm install --save-dev @types/node
 */

const jsonFilePath = "data/ebayJson.json";
const dataFromJson = JSON.parse(fs.readFileSync(jsonFilePath,'utf-8'));

for (const data of dataFromJson) {
   
  
test(`Retriving data from Json ${data.productName} and ${data.productCatagory}`,async({page})=>{
    test.setTimeout(600000);
   await page.goto("https://www.ebay.ca/");
   const title = await page.title();
   console.log("Title is : "+title); 
   const url =  page.url();
   console.log("Url is : "+url); 
    const searchTextBox = page.getByLabel("Search for anything");
      await searchTextBox.clear();
      await searchTextBox.fill(data.productName);
   
      const selectCatagory = page.getByLabel("Select a category for search");
      await selectCatagory.selectOption(data.productCatagory);
      const submitBtn = page.locator("#gh-search-btn");
      await submitBtn.click();
      const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
      await searchResults.waitFor({
         state: 'visible'
      })
      const isSearchResult = await searchResults.isVisible();
      expect(isSearchResult).toBeTruthy();
      console.log("Search Result is : "+await searchResults.textContent())
      await page.waitForTimeout(3000);
})

}