import { test, chromium } from "@playwright/test"


test("Performing Checkbox actions based on hardcoded value in W3C", async () => {
    test.setTimeout(40000);

    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const mustardCheckbox = page.getByRole('checkbox', { name: 'Mustard' });
    await mustardCheckbox.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})



test("Performing1 Checkbox actions based on hardcoded value in W3C", async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const tomatoCheckbox = page.getByRole('checkbox', { name: 'Tomato' });
    await tomatoCheckbox.click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

//=======================================================================================

test("performing Checkbox  all the checkbox actions based on Dynamic value in W3C", async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox/");
    const title = await page.title();
    console.log("Title is :" + title);
    const url = page.url();
    console.log("Url is :" + url);
    const sandwichTypes = page.locator("//ul[@class='checkboxes']/li")
    console.log("Total Sandwich types are :" + await sandwichTypes.count());
    for (let index = 0; index < await sandwichTypes.count(); index++) {
        const sandwich = sandwichTypes.nth(index);
        const clickSandwich = sandwich.locator("xpath=/div");
        await clickSandwich.click()
        await sandwich.click();

    }
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})





