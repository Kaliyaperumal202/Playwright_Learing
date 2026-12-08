
import { test, chromium, expect } from "@playwright/test"

/**
 * Screencasting
 * =============
 *    - It is a live recording with traking of an action and it is binded to the page.
 */

test("Screen Casting with Actions in Ebay ", async ({ context }) => {
    test.setTimeout(120000);
    const page = await context.newPage();
    await page.screencast.start({
        path: 'screencasting/ebayScreenCasting.webm',
        size: {
            width: 1200,
            height: 800
        }
    });

    const disposal = await page.screencast.showActions({
        position: 'top-right',
        fontSize: 24,
        duration: 1000
    })
    await page.goto("https://www.ebay.com/");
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
    await page.waitForTimeout(3000);
    await disposal.dispose();
    await page.screencast.stop();
    await page.close();

})

