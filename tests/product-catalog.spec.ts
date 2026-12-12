import {expect, test} from "@playwright/test";

test('should validate product details',async ({page})=>{
    await page.goto('');
    await page.getByRole("link", {name: 'Books'}).first().click();
    await page.getByRole("link",{name:'Fiction',exact:true}).click();
    await expect(page.locator('[itemprop="price"]')).toHaveText('24.00');
    await page.waitForTimeout(5000);
});