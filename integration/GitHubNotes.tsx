// 변경: Stories용 서버 컴포넌트. 피드에서 GitHub 원문 링크만 허용한다.
const home = "https://develupday.github.io/developday.github.io/";
const feed = home + "feed.json";
type Note = { title: string; url: string; tags: string[] };

export function parseNotes(payload: unknown): Note[] {
    if (!payload || typeof payload !== "object" || !("items" in payload) || !Array.isArray(payload.items)) return [];
    const notes = new Map<string, Note>();
    for (const item of payload.items) {
        if (typeof item?.url !== "string" || !item.url.startsWith(home) ||
            !/^posts\/[a-z0-9_-]+\/$/i.test(item.url.slice(home.length)) ||
            item.id !== item.url || typeof item.title !== "string" || !item.title.trim()) continue;
        const tags = Array.isArray(item.tags) ? item.tags.filter((tag: unknown) => typeof tag === "string") : [];
        notes.set(item.url, { title: item.title.trim(), url: item.url, tags });
    }
    return Array.from(notes.values());
}

export default async function GitHubNotes({ tags = [] }: { tags?: string[] }) {
    let notes: Note[] = [];
    try {
        const response = await fetch(feed, {
            next: { revalidate: 900 }, redirect: "error", signal: AbortSignal.timeout(3500),
        });
        if (response.ok) notes = parseNotes(await response.json());
    } catch {
        // 피드 지연 때문에 Stories 본문 렌더링을 중단하지 않는다.
    }
    const topics = new Set(tags.map(tag => tag.toLowerCase()));
    const score = (note: Note) => note.tags.filter(tag => topics.has(tag.toLowerCase())).length;
    const visible = notes.sort((a, b) => score(b) - score(a)).slice(0, 3);
    return (
        <section className="surface-card border-round-2xl p-4" aria-label="GitHub 개발 노트">
            <h2 className="text-xl font-semibold mt-0"><a href={home}>GitHub 개발 노트 ↗</a></h2>
            {visible.length > 0 && (
                <ul className="list-none m-0 p-0">
                    {visible.map(note => (
                        <li key={note.url} className="mb-3">
                            <a className="text-primary line-height-3" href={note.url}>{note.title} ↗</a>
                        </li>
                    ))}
                </ul>
            )}
            <a href={home + "labs/"}>코드 실습실 ↗</a>
        </section>
    );
}
