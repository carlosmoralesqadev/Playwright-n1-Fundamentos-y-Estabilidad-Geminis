import { test, expect } from "@playwright/test";

test.describe(" Eventos de teclado ", () => {
    test("Escribir secuencia y validad captura", async ({page}) => {
        await page.goto("https://the-internet.herokuapp.com/key_presses");
        await page.locator("input[type='text']").click();
        await page.locator("input[type='text']").pressSequentially("PLAYWRIGHT");
        await expect(page.locator("p#result")).toHaveText("You entered: T");
        await page.locator("input[type='text']").press("Escape")
        await expect(page.locator("p#result")).toHaveText("You entered: ESCAPE");
    })
})