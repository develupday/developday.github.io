import { expect, test, type Page, type TestInfo } from "@playwright/test";

async function verifyLayout(page: Page, testInfo: TestInfo, name: string) {
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("nav")).toHaveCSS("display", "flex");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(name + ".png"), fullPage: true });
}

test("검색, 추천, 테마와 출처 필터", async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("./");
    await verifyLayout(page, info, "home");
    await expect(page.locator(".hero a")).toHaveAttribute("href", /^https:\/\/blog\.developday\.com\/detail\?postId=/);
    await page.getByRole("button", { name: "GitHub", exact: true }).click();
    await expect(page.locator(".articles > li .byline strong").first()).toHaveText("GitHub");
    await page.getByRole("searchbox").fill("왜 주문 날짜가 달라질까?");
    await expect(page.locator(".articles h2").first()).toContainText("서울과 UTC");
    const first = page.locator(".articles > li").first();
    await first.locator("summary").click();
    await expect(first.locator(".reading a").first()).toBeVisible();
    await page.getByRole("button", { name: /테마 전환/ }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await verifyLayout(page, info, "dark");
    expect(errors).toEqual([]);
});

test("로드맵, 저장소, 실습실과 소스", async ({ page }, info) => {
    await page.goto("./roadmap/");
    await expect(page.locator(".tracks article")).toHaveCount(3);
    await verifyLayout(page, info, "roadmap");
    await page.getByRole("link", { name: "프로젝트", exact: true }).click();
    await expect(page.locator(".panel h2 a").first()).toHaveAttribute("href", /^https:\/\/github.com\/develupday\//);
    await verifyLayout(page, info, "projects");
    await page.getByRole("link", { name: "실습실", exact: true }).click();
    await expect(page.locator("#keys")).toBeVisible();
    await page.getByRole("button", { name: "첫 주문 삭제" }).click();
    await expect(page.locator("fieldset").first().locator("input").first()).toHaveValue("문 앞");
    await expect(page.locator("fieldset").last().locator("input").first()).toHaveValue("경비실");
    await page.locator("#keys summary").click();
    await expect(page.locator("#keys pre")).toContainText("OrderKeys");
    await page.getByRole("button", { name: "회사 삭제" }).click();
    await expect(page.getByRole("button", { name: "작업실 삭제" })).toBeFocused();
    await page.getByRole("slider").press("Home");
    await expect(page.locator("output").last()).toContainText("2025");
    await verifyLayout(page, info, "labs");
});
