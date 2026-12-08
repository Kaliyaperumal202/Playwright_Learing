
import { test, expect } from "./P25_CustomFixtureLearning.spec"


test.only("Using page fixtures in Ebay ", async ({ page }) => {
  test.setTimeout(60000);
  const title = await page.title();
  console.log("Title is : " + title);
  const url = page.url();
  console.log("Url is : " + url);

  const searchTextBox = page.getByLabel("Search for anything");
  await searchTextBox.clear();
  await searchTextBox.fill("IPhone");

  const selectCatagory = page.getByLabel("Select a category for search");
  await selectCatagory.selectOption("Cell Phones & Accessories");
  const submitBtn = page.locator("#gh-search-btn");
  await submitBtn.click();
  await page.waitForTimeout(10000);
  const searchResults = page.locator("(//h1[@id='srp-results-heading']/span)[1]");
  const isSearchResult = await searchResults.isVisible();
  expect(isSearchResult).toBeTruthy();
  console.log("Search result is : " + isSearchResult);
  const resultValue = await searchResults.textContent();
  console.log("Result Text is : " + resultValue);

})  