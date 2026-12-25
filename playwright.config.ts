import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./e2e",
    reporter: "list",
    retries: 1,
    timeout: 45000,
    use: { baseURL: process.env.QA_URL, locale: "ko-KR", screenshot: "only-on-failure" },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 960 } } },
        { name: "mobile", use: { ...devices["iPhone 13"], viewport: { width: 390, height: 844 } } },
        { name: "small", use: { ...devices["Pixel 5"], viewport: { width: 320, height: 720 } } },
    ],
});
