
import { test, chromium, devices } from "@playwright/test"

/**
* Playwright support below features mobile testing
*  - mobile web view
*  - mobile reponsive testing
* 
* Not supported
* ============
*  - Native App
*  - Hybrid App
 */

test.use({ ...devices['iPhone 17 Pro'] })
test("Device Testing using Saucelab ", async ({ page }) => {
    test.setTimeout(40000);
    await page.goto("https://www.saucedemo.com/");
    await page.pause();
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    const userName = page.locator("#user-name");
    await userName.clear();
    await userName.fill("standard_user");

    const password = page.locator("#password");
    await password.clear();
    await password.fill("secret_sauce");
    const loginButton = page.locator("#login-button");
    await loginButton.click();
    await page.waitForTimeout(3000);
    await page.close();


})
