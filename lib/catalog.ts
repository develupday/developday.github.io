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

// 변경: 일반 검색이 실패하면 한국어 질문을 핵심 개념 단위로 나눠 관련순으로 정렬한다.
const concepts = [
    ["리액트", "react"], ["서버렌더링", "하이드레이션", "ssr"], ["재렌더링", "렌더링"],
    ["시간대", "시차", "날짜", "시간", "타임존", "utc", "자정", "주문일"],
    ["키보드", "포커스", "focus", "초점", "접근성"], ["목록", "리스트", "행", "key", "인덱스키"],
    ["메모", "입력값", "초안"], ["쉼표", "콤마", "금액", "커서"], ["한글", "조합", "ime"],
    ["로그인", "인증", "세션", "jwt", "oauth"], ["db", "데이터베이스", "postgresql", "쿼리", "sql"],
    ["느림", "느린", "느려", "성능", "실행 계획", "지연"], ["로그", "트레이스", "관측", "모니터링", "장애"],
    ["배포", "무중단", "롤링", "kubernetes", "쿠버네티스"], ["캐시", "캐싱", "cache", "갱신"],
    ["두번", "두 번", "중복"], ["삭제", "지우", "지워", "지웠", "지운"], ["msa", "마이크로서비스"],
];

export function searchPosts(posts: Post[], query: string, tag = "", source: Post["source"] | "" = "") {
    const candidates = filterPosts(posts, "", tag, source);
    const exact = filterPosts(candidates, query);
    if (exact.length) return exact;
    const terms = normalize(query).match(/[\p{L}\p{N}+#.]+/gu) ?? [];
    const groups = terms.slice(0, 24).map(word => {
        const root = word.replace(/(에서는|에서|으로|하면|하고|하는|인데|으로는|마다|들이|이랑|에게|해줘|을|를|에|의|랑|은|는|이|가|로|와|과|도|만)$/, "");
        return concepts.find(group => group.some(token => root === token || (token.length > 1 && root.startsWith(token))))
            ?? (root.length > 1 ? [root] : []);
    }).filter(group => group.length > 0);
    return candidates.map(post => {
        const title = normalize(post.title);
        const tags = post.tags.map(normalize);
        const summary = normalize(post.summary);
        const score = groups.reduce((total, group) => total + Math.max(...group.map(term =>
            tags.includes(term) ? 5 : title.includes(term) ? 4 : summary.includes(term) ? 1 : 0)), 0);
        return { post, score };
    }).filter(result => result.score > 0).sort((a, b) => b.score - a.score).map(result => result.post);
}
