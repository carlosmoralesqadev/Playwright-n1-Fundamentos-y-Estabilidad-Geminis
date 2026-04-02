import { test , expect } from "@playwright/test";

test.describe( "Pruebas de autenticación" , () => {
    test("Login con credenciales validad", async ({page}) => {
        await page.goto("https://the-internet.herokuapp.com/login");
        await page.getByRole("textbox", { name : "Username"}).fill("tomsmith");
        await page.getByRole("textbox", { name : "Password"}).fill("SuperSecretPassword!");
        await page.getByRole("button", { name : "Login" }).click();
        await expect(page.getByText("You logged into a secure area!")).toBeVisible();
        await expect(page.getByRole("link", { name : "Logout"})).toBeVisible()
    })
})