const {test, expect} = require('@playwright/test');

test ('client app test', async ({page})=>{
    const email = "anshika@gmail.com";
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    await page.goto("https://www.rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
    await page.getByRole("button", {name: "Login"}).click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", {name: " Add To Cart"}).click();
    // const allTitles = await page.locator(".card-body b").allTextContents();
    // //console.log(allTitles);
    // const count = await products.count();
    // for (let i=0; i<count; i++){
    //     if(await products.nth(i).locator("b").textContent() === productName){
    //         await products.nth(i).locator("text= Add To Cart").click();
    //         break;
    //     }
    // }
    // await page.locator("[routerlink*='cart']").click();
    await page.getByRole("Listitem").getByRole("button", {name: "  Cart "}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible
    // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();   //sudo class
    // expect(bool).toBeTruthy();
    await page.getByRole("button", {name: "Checkout"}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button", {name: "India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    // await page.locator("text=Checkout").click();
    // await page.locator("[placeholder*='Country']").pressSequentially('ind',{delay:100});
    // const dropdown = page.locator(".ta-results");
    // await dropdown.waitFor();
    // const optionsCount = await dropdown.locator("button").count();
    // for(let i=0; i<optionsCount; i++){
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     if(text === " India"){
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }
    // expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    // await page.locator("select.input.ddl").nth(1).selectOption("28");
    // await page.locator(".small input").first().fill("322");
    // await page.locator(".field .txt").nth(2).fill("RajeshKumar");
    // await(page.locator(".action__submit").click());
    // await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // const orderID = (await page.locator(".em-spacer-1 .ng-star-inserted").textContent()).trim();
    // console.log("Order Id is: "+orderID);
    // // await page.locator("[routerlink*='myorders']").click();
    // await page.getByRole('button', {name: '  ORDERS'}).click();
    // await page.locator(".ng-star-inserted [scope='row']").first().waitFor();
    // const rows = await page.locator("tbody tr");
    // for(let i=0; i<rows.count(); i++){
    //     const id = await page.locator("tbody tr [scope='row']").nth(i).textContent();
    //     if(id.includes(orderID)){
    //         // await page.locator("tbody tr .btn-primary").nth(i).click();
    //         await rows.nth(i).locator("button").first().click();
    //         break;
    //     }
    // }
    // await expect(page.locator("div .email-title")).toHaveText(" order summary ");
    await page.pause();
});