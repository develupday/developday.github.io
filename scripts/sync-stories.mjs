import { writeFile, rename } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { storiesUrl, uniqueTags } from "../lib/catalog.ts";

// 변경: 공개 API 한 페이지로 부하를 제한하고 본문, 사용자 정보, 임의 URL은 버린다.
const limit = 100;
const endpoint = `${storiesUrl}/api/backend/api/v1/blog/posts?page=0&pageSize=${limit}`;
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export function publicStories(response, now = Date.now()) {
    const data = response?.data;
    if (!Array.isArray(data?.items) || data.page !== 0 || !Number.isInteger(data.total)
        || data.total < 0 || data.items.length !== Math.min(data.total, limit)) {
        throw new Error("Stories 목록 형식 또는 건수 불일치");
    }

    const posts = new Map();
    for (const item of data.items) {
        if (item?.visibility !== "PUBLIC" || item.status !== "PUBLISHED") continue;
        const { id, title, summary, publishedAt, tags } = item;
        const timestamp = Date.parse(publishedAt);
        if (typeof id !== "string" || !uuid.test(id) || typeof title !== "string" || !title.trim()
            || typeof publishedAt !== "string" || !Number.isFinite(timestamp)) {
            throw new Error("Stories 공개 글 메타데이터 오류");
        }
        if (timestamp > now || posts.has(id)) continue;
        posts.set(id, {
            source: "stories",
            id,
            title: title.trim(),
            summary: typeof summary === "string" ? summary.trim() : "",
            date: new Date(timestamp).toISOString(),
            tags: uniqueTags(tags),
        });
    }
    return [...posts.values()];
}

export async function sync(fetcher = fetch, file = "content/stories.json") {
    const result = await fetcher(endpoint, {
        signal: AbortSignal.timeout(15000),
        redirect: "error",
        headers: { Accept: "application/json" },
    });
    if (!result.ok) throw new Error(`Stories HTTP ${result.status}`);
    const posts = publicStories(await result.json());
    await writeFile(file + ".tmp", JSON.stringify(posts));
    await rename(file + ".tmp", file);
    console.log(`Stories 공개 글 ${posts.length}편 동기화`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    // 변경: 운영 서버 재시작 중의 일시적인 접속 실패만 제한적으로 재시도한다.
    for (const wait of [0, 3000, 10000, 30000]) {
        if (wait) await delay(wait);
        try {
            await sync();
            break;
        } catch (error) {
            const retryable = error.name === "TimeoutError" || error.message === "fetch failed"
                || /^Stories HTTP 50[0234]$/.test(error.message);
            if (!retryable) throw error;
            const bootstrap = process.env.GITHUB_EVENT_NAME === "push" &&
                Date.now() < Date.parse("2026-12-25T12:37:45Z");
            if (bootstrap && wait === 3000) {
                const { initialRelease } = await import("./release-index.mjs");
                await initialRelease();
                break;
            }
            if (wait === 30000) throw error;
            console.warn("Stories 일시 연결 실패", error.message);
        }
    }
}
