import { readFileSync, readdirSync, writeFileSync, renameSync } from "node:fs";
import { spawnSync } from "node:child_process";
import matter from "gray-matter";
import { postUrl } from "../lib/catalog.ts";

// 변경: 배포된 HTML에는 문장 벡터나 모델 가중치를 포함하지 않는다.
const stories = JSON.parse(readFileSync("content/stories.json", "utf8"));
const notes = readdirSync("content/posts").filter(name => name.endsWith(".mdx")).map(name => {
    const { data } = matter(readFileSync("content/posts/" + name, "utf8"));
    return { ...data, source: "github", slug: name.slice(0, -4) };
});
const input = [...stories, ...notes].map(post => ({
    url: postUrl(post),
    text: [post.title, post.summary, ...(post.tags ?? [])].join(" "),
}));
const result = spawnSync("python3", ["scripts/recommend.py"], {
    input: JSON.stringify(input), encoding: "utf8", stdio: ["pipe", "pipe", "inherit"],
});
if (result.status !== 0) throw result.error ?? new Error("관련 글 계산 실패");
const related = JSON.parse(result.stdout);
const urls = new Set(input.map(item => item.url));
for (const url of urls) {
    if (!Array.isArray(related[url]) || related[url].some(link => link === url || !urls.has(link))) {
        throw new Error("추천 결과 검증 실패");
    }
}
writeFileSync("content/related.json.tmp", JSON.stringify(related));
renameSync("content/related.json.tmp", "content/related.json");
console.log(`MiniLM: ${urls.size} posts, ${Object.values(related).flat().length} recommendations`);
