import {expect, test} from "@playwright/test";
import {faker} from "@faker-js/faker/locale/en_IN";

const requiredEnv = ['EMAIL', 'PASSWORD'] as const;
for (const key of requiredEnv) {
    if (!process.env[key]?.trim()) {
        throw new Error(
            `Missing required environment variable: ${key}. Check your .env file or CI secrets.`
        );
    }
}
const EMAIL:string = process.env.EMAIL!;
const PASSWORD:string = process.env.PASSWORD!;
const LOGIN = "Log in";
test('should reject empty credentials',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').clear();
    await page.getByLabel('Password').clear();
    await page.getByRole("button",{name:LOGIN}).click();
    const errorMessage = page.getByText('No customer account found');
    await expect(errorMessage).toBeVisible();
    await expect(page.getByRole("button", {name: LOGIN})).toBeVisible();
    await expect(page.getByRole('link', { name: EMAIL })).not.toBeVisible();
});
test('should reject an unregistered email',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(faker.internet.email());
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole("button",{name:LOGIN}).click();
    const errorMessage = page.getByText('No customer account found');
    await expect(errorMessage).toBeVisible();
    await expect(page.getByRole("button", {name: LOGIN})).toBeVisible();
    await expect(page.getByRole('link', { name: EMAIL })).not.toBeVisible();
});
test('should reject an invalid email format',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(faker.person.firstName());
    await page.getByRole("button",{name:LOGIN}).click();
    const emailError = page.locator('span[data-valmsg-for="Email"]');
    await expect(emailError).toBeVisible();
    await expect(emailError).toHaveText('Please enter a valid email address.');
    await expect(page.getByRole("button", {name: LOGIN})).toBeVisible();
    await expect(page.getByRole('link', { name: EMAIL })).not.toBeVisible();
});
test('should reject an incorrect password',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(EMAIL);
    await page.getByLabel('Password').fill(faker.person.firstName());
    await page.getByRole("button",{name:LOGIN}).click();
    const errorMessage =  page.getByText("The credentials provided are incorrect");
    await expect(errorMessage).toBeVisible();
    await expect(page.getByRole("button", {name: LOGIN})).toBeVisible();
    await expect(page.getByRole('link', { name: EMAIL })).not.toBeVisible();
});
test('should login successfully with valid credentials',async ({page})=>{
    await page.goto('/login');
    await page.getByLabel('Email').fill(EMAIL);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole("button",{name:'Log in'}).click();
    await expect(page.getByRole("link", {name: EMAIL})).toBeVisible();
});