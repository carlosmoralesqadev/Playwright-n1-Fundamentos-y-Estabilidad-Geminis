// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * Configuración de Playwright
 */
export default defineConfig({
    testDir: "./tests",

    // Ejecuta tests en paralelo
    fullyParallel: true,

    // Evita subir código con test.only en CI
    forbidOnly: !!process.env.CI,

    // ❌ SIN reintentos (si falla, falla de una)
    retries: 0,

    // Workers (en CI usa 1 solo, en local usa todos)
    workers: process.env.CI ? 1 : undefined,

    // Reporte HTML
    reporter: "html",

    // ⏱️ Tiempo máximo por test (7.5 segundos TOTAL)
    timeout: 17500,

    // ⏱️ Tiempo máximo para los expect (muy importante)
    expect: {
        timeout: 17500,
    },

    use: {
        // ⏱️ Tiempo máximo para acciones (click, fill, etc)
        actionTimeout: 17500,

        // ⏱️ Tiempo máximo para navegación (page.goto, etc)
        navigationTimeout: 17500,

        // 📸 Screenshot automático SOLO si falla
        screenshot: "only-on-failure",
        // 📂 Se guarda en: test-results/

        // 🐢 Hace todo más lento para ver qué pasa (solo si activas HEADED)
        launchOptions: {
            slowMo: process.env.HEADED ? 1500 : 0,
        },

        // 🧠 Guarda trace solo si falla (útil para debug)
        trace: "on-first-retry",
    },

    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
    ],
});
