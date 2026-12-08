
import { test,expect } from "@playwright/test"
import fs from "fs"
import XLSX from "xlsx"

/**
 * Reading the data from Excel file
 * We need an external library to read data from Excel
 * npm install xlsx
 */

const excelFilePath = "data/ebayexcel.xlsx";
const workbook  = XLSX.readFile(excelFilePath);
const firstSheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[firstSheetName];
const sheetToJson = XLSX.utils.sheet_to_json(sheet);


for (const data of sheetToJson) {
    
   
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