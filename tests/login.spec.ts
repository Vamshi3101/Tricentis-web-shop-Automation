import {expect, test} from "@playwright/test";
import {faker} from "@faker-js/faker/locale/en_IN";

const EMAIL:string = process.env.EMAIL??faker.internet.email();
const PASSWORD:string = process.env.PASSWORD??faker.internet.password();
test('Empty credentials',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').clear();
    await page.getByLabel('Password').clear();
    await page.getByRole("button",{name:'Log in'}).click();
    const errorMessage = page.getByText('No customer account found');
    await expect(errorMessage).toBeVisible();
});
test('Unregistered email',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(faker.internet.email());
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole("button",{name:'Log in'}).click();
    const errorMessage = page.getByText('No customer account found');
    await expect(errorMessage).toBeVisible();
});
test('Wrong password',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(EMAIL);
    await page.getByLabel('Password').fill(faker.person.firstName());
    await page.getByRole("button",{name:'Log in'}).click();
    const errorMessage =  page.getByText("The credentials provided are incorrect");
    await expect(errorMessage).toBeVisible();
});
test('Successful login flow',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(EMAIL);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole("button",{name:'Log in'}).click();
    await expect(page.getByRole("listitem").first()).toHaveText(EMAIL);
});