import { test as base, expect } from "@playwright/test"

/**
 * Step tobe followed to creata a custom fixture and export it
 * 1. Importing test and providing alias name as base
 * 2. Extend the base and re-define the fixtures behaviour and Assign it back to test variable.
 * 3. export the test variable
 */
const test = base.extend({
    page: async ({ page }, use) => {
        await page.goto("https://www.ebay.com/");
        use(page);
        console.log("Page fixture is completed")
    }
})

export { expect, test }