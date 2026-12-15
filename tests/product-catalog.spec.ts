import {expect, test} from "@playwright/test";

test('should validate product details',async ({page})=>{
    await page.goto('');
    await page.getByRole("link", {name: 'Jewelry'}).first().click();
    const firstProduct = page.locator(".product-item").first();
    const productName = (await firstProduct.locator('.product-title').getByRole("link").textContent())?.trim();
    await firstProduct.locator('.product-title')
        .getByRole("link").click();
    await expect(page.locator('.product-name').getByRole("heading",{
        name: productName!,
        exact: true
    })).toBeVisible();
    await expect(page.locator(".product-review-links")).toBeVisible();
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

test('should display a no results found message when non existent product is searched',async({page})=>{
    await page.goto('/');
    await page.locator("#small-searchterms").fill("NoSuchProduct-987654321");
    await page.getByRole("button", { name: 'Search' }).click();
    const message = page.getByText("No products were found that matched your criteria.");
    await expect(message).toBeVisible();
});

test('should show product details when exact match is searched and clicked',async ({page})=>{
    await page.goto('/');
    await page.locator("#small-searchterms").fill("Blue Jeans");
    await page.locator('li.ui-menu-item').filter({hasText:/^Blue Jeans$/}).click();
    await expect(page.locator('.product-name').getByRole("heading",{name:'Blue Jeans'})).toBeVisible();
    await expect(page.locator(".product-review-links")).toBeVisible();
});

test('should return matching products for partial search', async ({page})=>{
    await page.goto('/');
    await page.locator("#small-searchterms").fill("Blue Jean");
    await expect(page.locator('li.ui-menu-item').filter({hasText:/^Blue Jean.*/})).toBeVisible();
    await page.getByRole("button", { name: 'Search' }).click();
    await expect(page.locator(".item-box").first()).toBeVisible();
});

test('should return matching products case insensitive', async ({page})=>{
    await page.goto('/');
    await page.locator("#small-searchterms").fill("bLuE jeAns");
    await expect(page.locator('li.ui-menu-item').filter({hasText:/^Blue Jeans.*/})).toBeVisible();
    await page.getByRole("button", { name: 'Search' }).click();
    await expect(page.locator(".item-box").first()).toBeVisible();
});