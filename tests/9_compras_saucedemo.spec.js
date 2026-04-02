import { test, expect } from "@playwright/test";

test.describe("Flujoi de compra E2E - ", ()=> {

    test("Comprar Mochila y Linterna Exitosamente", async ({page}) => {
        await page.goto("https://www.saucedemo.com/");

        //login
        await page.getByRole("textbox", { name : "Username", exact : true }).fill("standard_user");
        await page.getByRole("textbox", { name : "Password", exact : true }).fill("secret_sauce");
        await page.getByRole("button",  { name : "Login",    exact : true}).click();

        //Selección Precisa
        await page.locator(".inventory_item").filter({ hasText: "Sauce Labs Backpack" }).getByRole("button",  { name : "Add to cart" , exact : true }).click();

        await page.locator(".inventory_item").filter({ hasText: "Sauce Labs Bike Light"}).getByRole("button", { name : "Add to cart", exact : true  }).click()

    })
})