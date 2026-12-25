import { defineConfig, devices } from "@playwright/test";

// 변경: 일반 Pages 빌드와 분리해 실제 공개 사이트만 검증한다.
export default defineConfig({
    testDir: ".",
    testMatch: "stories.spec.ts",
    timeout: 75000,
    retries: 0,
    workers: 1,
    reporter: "list",
    outputDir: "../../test-results",
    use: { locale: "ko-KR", serviceWorkers: "block", screenshot: "only-on-failure" },
    projects: [
        { name: "desktop-1440", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 960 } } },
        { name: "mobile-390", use: { ...devices["iPhone 13"], viewport: { width: 390, height: 844 } } },
        { name: "mobile-320", use: { ...devices["Pixel 5"], viewport: { width: 320, height: 720 } } },
    ],
});
