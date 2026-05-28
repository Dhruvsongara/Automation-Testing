const {test, expect} = require("@playwright/test");

test("Assignment 1", async ({page})=>{
    const base_url = "https://eventhub.rahulshettyacademy.com/login";
    const email = "dhruv@gmail.com";
    const password = "Dhruv@2205";

    await page.goto(base_url);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.locator("#password").fill(password);
    await page.getByRole("button", {name : "Sign In"}).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    const dropdown = await page.locator(".relative button").first().click();
    // await dropdown.first().click();
    await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
    await page.getByPlaceholder("Event title").fill("cricketmatch")
    await page.getByPlaceholder("Describe the event…").fill("This is a cricket event");
    const categories = await page.locator("#category");
    await categories.selectOption("Sports");
    await page.locator("#city").fill("Ahmedabad");
    await page.locator("#venue").fill("isckon cross road");
    await page.getByLabel("event-date-&-time").fill('31-12-2026T10:00');
    // doubt
    await page.getByPlaceholder("0.00").fill("500");
    await page.getByPlaceholder("e.g. 500").fill("1000");
    await page.getByRole("button", {name: "+ Add Event"}).click();
    await page.pause();
});