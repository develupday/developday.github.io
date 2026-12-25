import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// 변경: 프로젝트 경로 누락으로 배포 후 CSS와 스크립트가 깨지는 회귀를 검사한다.
const base = process.env.PAGES_BASE_PATH ?? "";
const files = readdirSync("out", { recursive: true }).filter(name => name.endsWith(".html"));
assert(files.includes("index.html") && existsSync("out/.nojekyll"));
let count = 0;
for (const file of files) {
    const html = readFileSync(join("out", file), "utf8");
    for (const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
        const path = decodeURIComponent(match[1].split(/[?#]/)[0]);
        assert(path === base || path.startsWith(base + "/"), file + " → " + path);
        const target = join("out", path.slice(base.length));
        assert(existsSync(target) && (!path.endsWith("/") || existsSync(join(target, "index.html"))),
            file + " → " + target);
        count++;
    }
}
console.log(`정적 HTML ${files.length}개, 내부 링크 및 리소스 ${count}건 확인`);

const feed = JSON.parse(readFileSync("out/feed.json", "utf8"));
assert.equal(new Set(feed.items.map(item => item.id)).size, feed.items.length);
for (const item of feed.items) {
    assert(item.url.startsWith(feed.home_page_url + "posts/"));
    const path = new URL(item.url).pathname;
    assert(path.startsWith(base + "/posts/"));
    assert(existsSync(join("out", path.slice(base.length), "index.html")));
}
console.log(`GitHub 노트 피드 ${feed.items.length}건 확인`);
