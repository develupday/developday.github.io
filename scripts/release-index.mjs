import { createHash } from "node:crypto";
import { writeFile, rename } from "node:fs/promises";

// 변경: 첫 배포에만 허용한 공개 색인. 해시·시간이 다르거나 정기 갱신이면 사용하지 않는다.
const blob = "5ce21713f441ac5a9556a8b0f51fb40054601282";
const digest = "66a459153351b3f85776a04b72069761d17791038eab6c48b66ed7e29745a424";

export function releaseIndex(bytes, now = Date.now()) {
    if (createHash("sha256").update(bytes).digest("hex") !== digest) throw new Error("색인 대조 실패");
    const { syncedAt, posts } = JSON.parse(bytes);
    const age = now - Date.parse(syncedAt);
    if (!(age >= 0 && age < 3600000)) throw new Error("색인 유효 시간 초과");
    return { syncedAt, posts };
}

export async function initialRelease() {
    const response = await fetch(`https://api.github.com/repos/develupday/developday.github.io/git/blobs/${blob}`, {
        headers: { Accept: "application/vnd.github.raw+json" },
        redirect: "error", signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error("공개 색인 조회 실패 " + response.status);
    const { syncedAt, posts } = releaseIndex(await response.text());
    await writeFile("content/stories.json.tmp", JSON.stringify(posts));
    await rename("content/stories.json.tmp", "content/stories.json");
    console.warn(`::warning::공개 색인 사용 · ${syncedAt} · ${posts.length}편`);
}
