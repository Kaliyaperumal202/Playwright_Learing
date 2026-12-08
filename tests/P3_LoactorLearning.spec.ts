


/**
 * Locaors Learning
 * ================
 * page.locator('engine=value') 
css=
xpath=
text=
id=
data-testid=
role=
==============================
Playwright User-Facing Locators in Typescript
In Playwright, modern locator strategy focuses on:
Accessibility
User behavior
Stable automation
Readability
Maintainability
The most commonly used smart locators are:
getByRole()
getByAltText()
getByLabel()
Attribute-based locators (locator('[attribute=value]'))

1. getByRole()
getByRole() locates elements using:
ARIA Role
HTML semantic role
Accessible name
This is the MOST RECOMMENDED locator in Playwright.

Syntax
page.getByRole(role, options)

Properties of getByRole()
Property
Purpose
name
Accessible name
exact
Exact text match
checked
Checkbox/radio state
disabled
Disabled element
expanded
Expand/collapse state
pressed
Toggle button state
selected
Selected option
includeHidden
Include hidden elements
level
Heading level
name regex
Partial matching

Common HTML Roles
Role
HTML Tag
button
<button>
link
<a>
textbox
<input>
checkbox
<input type="checkbox">
radio
<input type="radio">
heading
<h1> to <h6>
img
<img>
table
<table>
row
<tr>
cell
<td>
combobox
<select>

Example 1 — Button
HTML
<button>Login</button>
Playwright
await page.getByRole('button', {
   name: 'Login'
}).click();

Example 2 — Link
HTML
<a href="/home">Home</a>
Playwright
await page.getByRole('link', {
   name: 'Home'
}).click();

Example 3 — Heading
HTML
<h1>Dashboard</h1>
Playwright
await page.getByRole('heading', {
   name: 'Dashboard'
});

Example 4 — Checkbox
HTML
<input type="checkbox" checked>
Playwright
await page.getByRole('checkbox', {
   checked: true
});

Example 5 — Exact Match
await page.getByRole('button', {
   name: 'Save',
   exact: true
});

Best Use Cases for getByRole()
Web Element
Recommended
Button
Yes
Link
Yes
Checkbox
Yes
Radio button
Yes
Dropdown
Yes
Dialog
Yes
Table
Yes
Menu
Yes
Tabs
Yes

Advantages of getByRole()
Very stable
Accessibility validation
Less flaky
Human readable
Auto waiting supported

2. getByLabel()
getByLabel() is mainly used for:
Input fields
Forms
Textareas
Checkboxes
Radio buttons
It works using associated <label> tag.

Syntax
page.getByLabel(text)

Properties of getByLabel()
Property
Purpose
exact
Exact matching
regex
Partial matching

Example 1 — Input Field
HTML
<label>Email</label>
<input type="text">
Playwright
await page.getByLabel('Email')
         .fill('test@gmail.com');

Example 2 — Using "for" Attribute
HTML
<label for="username">Username</label>
<input id="username">
Playwright
await page.getByLabel('Username')
         .fill('Admin');

Example 3 — Checkbox
HTML
<label>
  Accept Terms
  <input type="checkbox">
</label>
Playwright
await page.getByLabel('Accept Terms').check();

Best Use Cases for getByLabel()
Web Element
Recommended
Textbox
Yes
Password field
Yes
Checkbox
Yes
Radio button
Yes
Textarea
Yes

Advantages
Best for forms
Accessibility friendly
Cleaner than XPath
Very readable

3. getByAltText()
getByAltText() is specifically for images.
It locates elements using:
alt=""
attribute.

Syntax
page.getByAltText(text)

Properties of getByAltText()
Property
Purpose
exact
Exact match
regex
Partial match

Example 1 — Image
HTML
<img src="logo.png" alt="Company Logo">
Playwright
await page.getByAltText('Company Logo');

Example 2 — Partial Match
await page.getByAltText(/logo/i);

Best Use Cases for getByAltText()
Web Element
Recommended
Images
Yes
Icons
Yes
SVG images
Sometimes

Advantages
Accessibility testing
Stable image validation
User-facing locator

4. getByAttribute() (Important Clarification)
There is NO built-in method called:
getByAttribute()
in Playwright.
Instead, Playwright uses:
locator()
with CSS attributes.

Syntax
page.locator('[attribute="value"]')

Common Attribute Locators
Attribute
Usage
id
Unique element
class
CSS class
name
Form fields
type
Input types
placeholder
Placeholder
data-testid
Automation testing
aria-label
Accessibility

Example 1 — id Attribute
HTML
<input id="username">
Playwright
await page.locator('#username').fill('Admin');
or
await page.locator('[id="username"]');

Example 2 — name Attribute
HTML
<input name="email">
Playwright
await page.locator('[name="email"]');

Example 3 — data-testid
HTML
<button data-testid="login-btn">
Playwright
await page.locator('[data-testid="login-btn"]');
OR Recommended:
await page.getByTestId('login-btn');

Example 4 — aria-label
HTML
<input aria-label="Search">
Playwright
await page.locator('[aria-label="Search"]');

Best Use Cases for Attribute Locators
Web Element
Recommended
Dynamic elements
Yes
Framework components
Yes
Hidden elements
Yes
Custom controls
Yes

Comparison Table
Locator
Best For
Stability
getByRole
Buttons, links, tables
Very High
getByLabel
Forms
Very High
getByAltText
Images
High
Attribute locator
Dynamic/custom elements
Medium-High

Recommended Locator Strategy
1. getByRole()
2. getByLabel()
3. getByAltText()
4. getByTestId()
5. Attribute locator
6. CSS
7. XPath

Real-Time Login Page Example
HTML
<label for="user">Username</label>
<input id="user" type="text">

<label for="pass">Password</label>
<input id="pass" type="password">

<button>Login</button>

Playwright
await page.getByLabel('Username')
         .fill('Admin');

await page.getByLabel('Password')
         .fill('admin123');

await page.getByRole('button', {
   name: 'Login'
}).click();

Enterprise Recommendation
Scenario
Best Locator
Buttons
getByRole
Form fields
getByLabel
Images
getByAltText
Automation-specific
getByTestId
Dynamic DOM
Attribute locator
Complex hierarchy
CSS
Last option
XPath

====================================
1. getByRole() - Works based on ARIA roles (button, link, checkbox, etc.) 
await page.getByRole('button', { name: 'Login' }).click();
await page.getByRole('link', { name: 'Home' }).click();
await page.getByRole('checkbox', { name: 'Remember me' }).check();
await page.getByRole('radio', { name: 'Male' }).check();

Visible text
aria-label
aria-labelledby
Associated <label> (for inputs)
alt attribute (for images)
title attribute (fallback)

* <button>Login</button>
await page.getByRole('button', { name: 'Login' }).click();

• <button aria-label="Submit Form"></button>
await page.getByRole('button', { name: 'Submit Form' }).click();

• <a href="/home">Home</a>
await page.getByRole('link', { name: 'Home' }).click();

• <label>
  <input type="checkbox" />
  Remember me
</label>
await page.getByRole('checkbox', { name: 'Remember me' }).check();

• <label>
  <input type="radio" name="gender" />
  Male
</label>
await page.getByRole('radio', { name: 'Male' }).check();

* <label>Username</label>
<input type="text" />
await page.getByRole('textbox', { name: 'Username' }).fill('admin');

• <input type="text" aria-label="Email Address" />
await page.getByRole('textbox', { name: 'Email Address' }).fill('test@mail.com');

• <img src="logo.png" alt="Company Logo" />
await page.getByRole('img', { name: 'Company Logo' });

• <button aria-label="Close"></button>
await page.getByRole('button', { name: 'Close' }).click();

2. getByText()
👉 Finds element by visible text
await page.getByText('Submit').click();
await page.getByText('Welcome Mathan').isVisible();

3. getByLabel()  - Best for input fields linked with labels 
await page.getByLabel('Username').fill('admin');
await page.getByLabel('Password').fill('admin123');

4. getByPlaceholder()
👉 Uses placeholder attribute
await page.getByPlaceholder('Enter username').fill('admin');

5. getByTestId() 
Uses data-testid (or configured test id) 
await page.getByTestId('login-btn').click();

 6. getByAltText()  - for images
await page.getByAltText('Company Logo').isVisible();

7. getByTitle()
👉 Uses title attribute
await page.getByTitle('Close').click();

8. getByDisplayValue()
👉 For input fields with pre-filled values
await page.getByDisplayValue('admin').clear();

 
*/

import { test, chromium } from "@playwright/test"

test("Learning Locator using x-path ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.ebay.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    await page.locator("xpath=//input[@placeholder='Search for anything']").fill("Iphone");
    await page.locator("//span[text()='Search']").click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Learning Locator using Css,Id,text ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://www.demoblaze.com/");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    await page.locator("text=Log in").last().click();
    await page.locator("id=loginusername").fill("Maddy31");
    await page.locator("css=#loginpassword").fill("Testing123");
    await page.locator("text=Log in").nth(1).click();
    //await page.waitForTimeout(3000);
    await page.locator("//a[text()='Log out']").click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})

test("Learning Locator using accessible locators ", async () => {
    test.setTimeout(40000);
    const browser = await chromium.launch({
        headless: false
    });
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const title = await page.title();
    console.log("Title is : " + title);
    const url = page.url();
    console.log("Url is : " + url);
    await page.getByRole('textbox', { name: 'username' }).fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(3000);
    await page.close();
    await browserContext.close();
    await browser.close();
})