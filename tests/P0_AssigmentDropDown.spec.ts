
import { test, chromium } from "@playwright/test"



test("Handling the dropdown with diff properties in  tour", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://demo.guru99.com/test/newtours/register.php");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const countryDropdown = page.locator("//select[@name='country']");
    await countryDropdown.selectOption("INDIA");
    const submitBtn = page.locator("//input[@type='submit']");
    await submitBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})



//============================================

test("Handling the dropdown with diff properties in  amazon", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.amazon.in/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const searchTextBox = page.locator("//input[@id='twotabsearchtextbox']");
    await searchTextBox.fill(" T-shirt");

    const searchDropdown = page.locator("//select[@id='searchDropdownBox']");
    await searchDropdown.selectOption("search-alias=apparel");

    const submitBtn = page.locator("#nav-search-submit-button");
    await submitBtn.click();
    await page.waitForTimeout(3000);

    await page.close();
    await browserContext.close();
    await browser.close();
})

