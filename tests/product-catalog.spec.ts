import {expect, test} from "@playwright/test";

test('should validate product details',async ({page})=>{
    await page.goto('');
    await page.getByRole("link", {name: 'Books'}).first().click();
    await page.getByRole("link",{name:'Fiction',exact:true}).click();
    await expect(page.locator('[itemprop="price"]')).toHaveText('24.00');
});

test('should alert when empty search is done',async({page})=>{
   await page.goto('');
   await page.locator("#small-searchterms").clear();
   page.on('dialog',(dialog)=>{
       expect(dialog.message()).toBe("Please enter some search keyword");
       dialog.dismiss();
   })
   await page.getByRole("button", { name: 'Search' }).click();
});