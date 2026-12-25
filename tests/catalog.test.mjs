import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { filterPosts, getTags, postUrl, tagSlug, tagUrl } from "../lib/catalog.ts";
import { publicStories, sync } from "../scripts/sync-stories.mjs";

const item = {
    id: "01234567-89ab-4def-8123-123456789abc", title: "React 입력",
    summary: "한글 조합", tags: ["React", " react ", "키보드 접근성", null],
    status: "PUBLISHED", visibility: "PUBLIC", publishedAt: "2025-01-01T00:00:00Z",
    content: "<script>private</script>", author: { id: "hidden" }, url: "https://example.org",
};
const page = (...items) => ({ data: { page: 0, items, total: items.length } });
const [story] = publicStories(page(item));
const note = { source: "github", title: "노트", slug: "hello", summary: "", tags: ["react"] };

test("비공개, 초안, 예약 글 및 중복 ID 제외", () => {
    for (const change of [{ visibility: "PRIVATE" }, { status: "DRAFT" },
        { publishedAt: "2099-01-01T00:00:00Z" }, { status: null }]) {
        assert.deepEqual(publicStories(page({ ...item, ...change })), []);
    }
    assert.deepEqual(publicStories(page(item, item)), [story]);
    assert.deepEqual(publicStories(page()), []);
});

test("원문 주소 고정, 본문과 작성자 정보 미포함", () => {
    assert.deepEqual(Object.keys(story).sort(), ["date", "id", "source", "summary", "tags", "title"]);
    assert.equal(postUrl(story), "https://blog.developday.com/detail?postId=" + item.id);
    assert.equal(postUrl(note), "/posts/hello/");
    assert.throws(() => publicStories(page({ ...item, id: "../bad" })));
    assert.throws(() => publicStories({ data: { page: 0, total: 2, items: [] } }));
});

test("대소문자, 한글 자모, 다중 검색어, 출처와 태그 필터 조합", () => {
    const posts = [story, note];
    assert.deepEqual(filterPosts(posts, "REACT  한글".normalize("NFD"), "키보드 접근성"), [story]);
    assert.deepEqual(filterPosts(posts, "", "react", "github"), [note]);
    assert.deepEqual(filterPosts(posts, "없음"), []);
    assert.deepEqual(getTags(posts), [{ tag: "React", count: 2 }, { tag: "키보드 접근성", count: 1 }]);
});

test("태그 경로 구분자와 이스케이프 문자 충돌 방지", () => {
    assert.equal(tagUrl("GitHub-Pages"), "/tags/github-pages/");
    assert.notEqual(tagSlug("CI/CD"), tagSlug("CI~2f~CD"));
    assert.doesNotMatch(tagSlug("../?#%"), /[./?#%]/);
});

test("API 장애, 잘못된 응답에서는 기존 색인 유지, 다음 성공 시 교체", async t => {
    const dir = await mkdtemp(join(tmpdir(), "stories-"));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const path = join(dir, "index.json");
    await writeFile(path, "old");
    await assert.rejects(sync(async () => new Response(null, { status: 502 }), path));
    await assert.rejects(sync(async () => Response.json({}), path));
    assert.equal(await readFile(path, "utf8"), "old");
    await sync(async () => Response.json(page(item)), path);
    assert.deepEqual(JSON.parse(await readFile(path, "utf8")), [story]);
});

test("한국어 질문 순위와 필터 경계", async () => {
    const { searchPosts } = await import("../lib/catalog.ts");
    const clock = { ...story, title: "주문일이 달라졌다", tags: ["시간대"] };
    const focus = { ...story, title: "삭제 후 키보드 포커스", tags: ["포커스 관리"] };
    assert.equal(searchPosts([story, focus, clock], "왜 주문 날짜가 달라질까?")[0], clock);
    assert.equal(searchPosts([story, focus, clock], "삭제하면 초점이 사라져")[0], focus);
    assert.deepEqual(searchPosts([story, focus], "키보드 포커스", "", "github"), []);
    assert.deepEqual(searchPosts([story, focus], "없는검색어"), []);
});
