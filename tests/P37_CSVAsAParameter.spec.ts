
import { test,expect } from "@playwright/test"
import fs from "fs"
import { parse } from "csv-parse/sync";

/**
 * Reading the data from CSV file
 * We need an external library to read data from CSV
 * npm install csv-parse
 */

const csvFilePath = "data/ebaycsv.csv";
const connectWithCsv = fs.readFileSync(csvFilePath,'utf-8');
const dataFromCSV = parse(connectWithCsv,{
  columns: true,
  trim: true
})  

for (const dataSet of dataFromCSV) {
    
   
test(`Retriving data from Json ${dataSet.productName} and ${dataSet.productCatagory}`,async({page})=>{
    test.setTimeout(600000);
   await page.goto("https://www.ebay.ca/"); 
   const title = await page.title();
   console.log("Title is : "+title); 
   const url =  page.url();
   console.log("Url is : "+url); 
    const searchTextBox = page.getByLabel("Search for anything");
      await searchTextBox.clear();
      await searchTextBox.fill(dataSet.productName);
   
      const selectCatagory = page.getByLabel("Select a category for search");
      await selectCatagory.selectOption(dataSet.productCatagory);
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