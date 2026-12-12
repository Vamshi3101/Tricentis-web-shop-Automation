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
   const alertDialog = page.waitForEvent("dialog");
   const clickPromise= page.getByRole("button", { name: 'Search' }).click();
   const alert = await alertDialog;
   expect(alert.message()).toBe('Please enter some search keyword');
   await alert.dismiss();
   await clickPromise;
});