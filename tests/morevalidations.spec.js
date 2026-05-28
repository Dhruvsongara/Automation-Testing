const {test, expect} = require("@playwright/test");

test("testing exersice", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    page.on("dialog", dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover;

    const framepage = page.frameLocator("#courses-iframe");
    framepage.locator("li a[href*='lifetime-access']:visible").click();
    
    await expect(framepage.locator(".text span")).toBeVisible();
    await page.pause();
});