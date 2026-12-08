
import { test,chromium,expect } from "@playwright/test"

/**
 * Iterate the test using single dimension array
 */

const productNames = ['iPhone','Samsung','One Pluse','Lenovo','Realme'];

for (const productName of productNames) {
   
test(`Handling the single dimension array of product names are ${productName}`,async({page})=>{
    test.setTimeout(600000);
   await page.goto("https://www.ebay.ca/");
   const title = await page.title();
   console.log("Title is : "+title);
   const url =  page.url();
   console.log("Url is : "+url);
    const searchTextBox = page.getByLabel("Search for anything");
      await searchTextBox.clear();
      await searchTextBox.fill(productName);
   
      const selectCatagory = page.getByLabel("Select a category for search");
      await selectCatagory.selectOption("Cell Phones & Accessories");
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


const productDataSets = [
   {produceName: 'Samsung', productCatagory: 'Cell Phones & Accessories'},
   {produceName: 'T-Shirt', productCatagory: 'Clothing, Shoes & Accessories'},
   {produceName: 'Cricket Bat', productCatagory: 'Sporting Goods'},
];

for (const productDataSet of productDataSets) {
   
test(`Handling the multiple dimension array of product data sets are ${productDataSet.produceName} and ${productDataSet.productCatagory}`,async({page})=>{
    test.setTimeout(600000);
   await page.goto("https://www.ebay.ca/");
   const title = await page.title();
   console.log("Title is : "+title);
   const url =  page.url();
   console.log("Url is : "+url);
    const searchTextBox = page.getByLabel("Search for anything");
      await searchTextBox.clear();
      await searchTextBox.fill(productDataSet.produceName);
   
      const selectCatagory = page.getByLabel("Select a category for search");
      await selectCatagory.selectOption(productDataSet.productCatagory);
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