import { chromium, test } from "@playwright/test"



test("Learing Locator ", async () => {
    test.setTimeout(60000);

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
    await page.locator("//input[@name='firstName']").fill("sai");
    await page.locator("//input[@name='lastName']").fill("ram");
    await page.locator("//input[@name='phone']").fill("8072062933");
    await page.locator("//input[@name='email']").fill("perumal");
    //  Mailing Information
    await page.locator("//input[@name='address1']").fill("2/4kovilstreet");
    await page.locator("//input[@name='city']").fill("Chennai");
    await page.locator("//input[@name='state']").fill("TamilNadu");
    await page.locator("//input[@name='postalCode']").fill("609310");
    //user informantion
    await page.locator("//input[@name='userName']").fill("kaliyaperumalk2002@gmail.com");
    await page.locator("//input[@name='password']").fill("QWE123S");
    await page.locator("//input[@name='confirmPassword']").fill("QWE123S");
    const submitBtn = page.locator("//input[@type='submit']");
    await submitBtn.click();
    await page.waitForTimeout(4000);
    await page.close();
    await browserContext.close();
    await browser.close();
})


