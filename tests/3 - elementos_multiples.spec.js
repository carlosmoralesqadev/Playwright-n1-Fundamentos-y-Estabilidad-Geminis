import { test , expect } from "@playwright/test";

test.describe("Gestión de elementos dinamicos", () => {
    test("Crear y eliminar m{ultiples elemnetos", async ({page}) => {
        await page.goto(
            "https://the-internet.herokuapp.com/add_remove_elements/",
        );
        await page.getByRole("button", { name : "Add Element" }).click( { clickCount : 3 })
        await expect(page.getByRole("button", { name : "Delete" })).toHaveCount(3);
        await page.getByRole("button", { name : "Delete"}).nth(1).click();
        await page.getByRole("button", { name : "Delete"}).last().click();
        await expect(page.getByRole("button", { name : "Delete"})).toHaveCount(1)
    })
})