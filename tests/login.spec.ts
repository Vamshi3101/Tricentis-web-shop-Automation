import {expect, test} from "@playwright/test";
import 'dotenv/config';

// @ts-ignore
const LOGIN_ENDPOINT=process.env.BASE_URL+process.env.LOGIN_ENDPOINT;
const EMAIL:string = process.env.EMAIL??'';
const PASSWORD:string = process.env.PASSWORD??'';
test('login',async ({page})=>{
    await page.goto(LOGIN_ENDPOINT);
    await page.getByLabel('Email').fill(EMAIL);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.locator("//input[@type='submit' and @value='Log in']").click();
    await expect(page.locator("//div[@class='header-links']//a[@class='account']")).toHaveText(EMAIL);
})