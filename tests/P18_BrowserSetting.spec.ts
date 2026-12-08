
import { test, chromium, expect } from "@playwright/test"


/**
 * Browser Setting
 * ===============
 * - Clear Cookies
 * - ignoreHTTPSErrors
 * - maximizing the browser we dont have the direct method to do it, But We can change the view port and 
 *   increasing the screen size
 * - We can get the view port default browser size
 */

test("All the browser settings  ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false,
        args: ['--start-maximized']
    });

    /**
     * To handle the HTTP Errors we need to enable "ignoreHTTPSErrors" property binded to the context
     */
    const browserContext = await browser.newContext(
        {
            ignoreHTTPSErrors: true
        }
    );
    await browserContext.clearCookies();
    /**
     * await context.clearCookies();
 await context.clearCookies({ name: 'session-id' });
 await context.clearCookies({ domain: 'my-origin.com' });
 await context.clearCookies({ domain: /.*my-origin\.com/ });
 await context.clearCookies({ path: '/api/v1' });
 await context.clearCookies({ name: 'session-id', domain: 'my-origin.com' });
     */
    const page = await browserContext.newPage();
    await page.goto("https://jqueryui.com/slider/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const demoFrame = page.frameLocator("css=.demo-frame");
    const slider = demoFrame.locator("div#slider");
    const mover = demoFrame.locator("div#slider > span");
    const sliderBox = await slider.boundingBox();
    if (sliderBox) {
        const startX = sliderBox.x + sliderBox.width / 2;
        const startY = sliderBox.y;
        await mover.hover();
        await page.mouse.down();
        await page.mouse.move(startX, startY);
        await page.mouse.up();
    }
    await page.waitForTimeout(2000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Increasing the view port  ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });

    /**
     * To handle the HTTP Errors we need to enable "ignoreHTTPSErrors" property binded to the context
     */
    const browserContext = await browser.newContext(
        {
            viewport: {
                width: 1920,
                height: 1080
            }
        }
    );
    await browserContext.clearCookies();
    /**
     * await context.clearCookies();
 await context.clearCookies({ name: 'session-id' });
 await context.clearCookies({ domain: 'my-origin.com' });
 await context.clearCookies({ domain: /.*my-origin\.com/ });
 await context.clearCookies({ path: '/api/v1' });
 await context.clearCookies({ name: 'session-id', domain: 'my-origin.com' });
     */
    const page = await browserContext.newPage();
    await page.goto("https://jqueryui.com/slider/", {
        timeout: 10000,
        waitUntil: 'domcontentloaded'
    });
    console.log("My View Port is : " + page.viewportSize()?.height);
    console.log("My View Port is : " + page.viewportSize()?.width);
    const title = await page.title();
    console.log("Title is : " + title);
    await expect(page).toHaveTitle(title);
    const url = page.url();
    console.log("Url is : " + url);
    const demoFrame = page.frameLocator("css=.demo-frame");
    const slider = demoFrame.locator("div#slider");
    const mover = demoFrame.locator("div#slider > span");
    const sliderBox = await slider.boundingBox();
    if (sliderBox) {
        const startX = sliderBox.x + sliderBox.width / 2;
        const startY = sliderBox.y;
        await mover.hover();
        await page.mouse.down();
        await page.mouse.move(startX, startY);
        await page.mouse.up();
    }
    await page.waitForTimeout(2000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

