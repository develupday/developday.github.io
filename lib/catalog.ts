// 변경: 브라우저와 정적 페이지가 같은 글·태그 규칙을 공유한다.
export const storiesUrl = "https://blog.developday.com";

export type Post = {
    title: string;
    summary: string;
    date: string;
    tags: string[];
} & ({ source: "github"; slug: string } | { source: "stories"; id: string });

export function normalize(value: string) {
    return value.normalize("NFC").trim().toLowerCase();
}

export function uniqueTags(values: unknown): string[] {
    const tags = new Map<string, string>();
    if (Array.isArray(values)) {
        for (const value of values) {
            if (typeof value !== "string") continue;
            const key = normalize(value);
            if (key && !tags.has(key)) tags.set(key, value.trim().normalize("NFC"));
        }
    }
    return [...tags.values()];
}

export function getTags(posts: Post[]) {
    const counts = new Map<string, number>();
    for (const post of posts) {
        for (const tag of post.tags) {
            const key = normalize(tag);
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
    }
    return uniqueTags(posts.flatMap(post => post.tags))
        .map(tag => ({ tag, count: counts.get(normalize(tag)) ?? 0 }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ko"));
}

export function filterPosts(posts: Post[], query = "", tag = "", source: Post["source"] | "" = "") {
    const words = normalize(query).split(/\s+/);
    return posts.filter(post => {
        if (source && post.source !== source) return false;
        if (tag && !post.tags.some(value => normalize(value) === normalize(tag))) return false;
        const haystack = normalize([post.title, post.summary, ...post.tags].join(" "));
        return words.every(word => haystack.includes(word));
    });
}

export function postUrl(post: Post) {
    return post.source === "github" ? `/posts/${post.slug}/` : `${storiesUrl}/detail?postId=${post.id}`;
}

// 슬래시, 점 등 경로에서 의미를 갖는 태그도 단일 세그먼트로 만든다.
export function tagSlug(tag: string) {
    return normalize(tag).replace(/[^a-z0-9가-힣_-]/gu, char => "~" + char.codePointAt(0)?.toString(16) + "~");
}

export function tagUrl(tag: string) {
    return `/tags/${encodeURIComponent(tagSlug(tag))}/`;
}
