import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { storiesUrl } from "../../lib/catalog";

const github = "https://develupday.github.io/developday.github.io/";
const origin = process.env.STORIES_ORIGIN || storiesUrl;
const detail = /^https:\/\/blog\.developday\.com\/detail\?postId=[a-f0-9-]{36}$/i;
const notesId = "#github-notes";

// 변경: 합성 테스트 조회를 실제 독자 조회수에서 제외한다.
test.beforeEach(async ({ page }) => {
    await page.route("**/*trackView=true*", async route => {
        const url = new URL(route.request().url());
        if (url.origin === origin && url.pathname.includes("/blog/posts/")) {
            url.searchParams.set("trackView", "false");
            return route.continue({ url: url.href });
        }
        return route.continue();
    });
});

async function layout(page: Page, info: TestInfo, name: string) {
    await expect(page.locator("h1").first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const size = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
    await page.screenshot({ path: info.outputPath(name + ".png"), animations: "disabled" });
    console.log(info.project.name, name, "viewport", size[0], "document", size[1]);
    expect.soft(size[0]).toBe(info.project.use.viewport?.width);
    expect.soft(size[1]).toBeLessThanOrEqual(size[0] + 1);
}

async function checkNotes(page: Page, info: TestInfo, name: string) {
    const block = page.locator(notesId);
    await expect(block, name + "에 GitHub 개발 노트가 없습니다").toBeVisible({ timeout: 8000 });
    await block.scrollIntoViewIfNeeded();
    const links = block.locator("li a");
    await expect(links).toHaveCount(3);
    await expect(block.locator("h2 a")).toHaveAttribute("href", github);
    await expect(block.locator('a[href$="/labs/"]')).toHaveAttribute("href", github + "labs/");
    const feed = await page.request.get(github + "feed.json");
    expect(feed.ok()).toBeTruthy();
    const allowed = (await feed.json()).items.map((item: { url: string }) => item.url);
    for (const a of await links.all()) {
        const href = await a.getAttribute("href");
        expect(allowed).toContain(href);
        expect(href?.startsWith(github + "posts/")).toBeTruthy();
        const box = await a.boundingBox();
        expect(box && box.x >= -1 && box.x + box.width <= page.viewportSize()!.width + 1).toBeTruthy();
    }
    await layout(page, info, name);
    return block;
}

test("GitHub 홈에서 Stories 공개 글로 이동", async ({ page }, info) => {
    await page.goto(github, { waitUntil: "domcontentloaded" });
    await layout(page, info, "github");
    const link = page.locator(".hero a");
    await expect(link).toHaveAttribute("href", detail);
    const url = (await link.getAttribute("href"))!;
    const title = await page.locator(".hero h1").innerText();
    await link.click();
    await expect(page).toHaveURL(url);
    await expect(page.locator("article h1")).toHaveText(title, { timeout: 15000 });
    await layout(page, info, "story");
});

test("Stories 홈에서 노트 영역과 코드 실습실로 이동", async ({ page }, info) => {
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await layout(page, info, "home");
    const jump = page.locator('a[href="#github-notes"]');
    await expect(jump, "홈에 개발 노트 바로가기가 없습니다").toBeVisible();
    await jump.click();
    const block = await checkNotes(page, info, "home-notes");
    await block.locator('a[href$="/labs/"]').click();
    await expect(page).toHaveURL(github + "labs/");
    await expect(page.locator("#keys")).toBeVisible();
    await layout(page, info, "labs");
});

test("Stories 글에서 GitHub 노트 원문으로 돌아가기", async ({ page }, info) => {
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    const article = page.locator('a[href*="/detail?postId="]').first();
    await expect(article).toBeAttached({ timeout: 15000 });
    const url = new URL((await article.getAttribute("href"))!, origin);
    expect(url.origin).toBe(origin);
    expect(url.pathname).toBe("/detail");
    await page.goto(url.href, { waitUntil: "domcontentloaded" });
    await expect(page.locator("article h1")).toBeVisible({ timeout: 15000 });
    const block = await checkNotes(page, info, "article-notes");
    const first = block.locator("li a").first();
    const target = (await first.getAttribute("href"))!;
    await first.click();
    await expect(page).toHaveURL(target);
    await layout(page, info, "note");
});
