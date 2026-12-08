import { test, chromium } from "@playwright/test"


test("Performing Checkbox actions based on hardcoded value HTMLwebpage", async () => {
    test.setTimeout(40000);

    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.dofactory.com/html/input/checkbox")
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const htmlCheckbox = page.getByRole('checkbox', { name: 'HTML' });
    await htmlCheckbox.click();
    const cssCheckbox = page.getByRole('checkbox', { name: 'CSS' });
    await cssCheckbox.click();
    const javascriptCheckbox = page.getByRole('checkbox', { name: 'JAVASCRIPT' });
    await javascriptCheckbox.click();
    const csharpCheckbox = page.getByRole('checkbox', { name: 'CSHARP' });
    await csharpCheckbox.click();
    const submitBtn = page.locator("//input[@type='submit']");
    await submitBtn.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})


//==========================================================


test("selecting all checkboxes dynamically",async()=>{
    test.setTimeout(40000);
    const browser = await chromium.launch({
         headless:false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.dofactory.com/html/input/checkbox");
    const title = await page.title();
    console.log("Page title is : "+title);
    const url = page.url();
    console.log("Url is :" + url);
    const checkboxes = page.locator("input[type='checkbox']");
    const count = await checkboxes.count();
    console.log("Total checkboxes :" + count);
    for (let i = 0; i < count-2; i++) {
    await checkboxes.nth(i).check();
}
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})
