"use client";

import { useState } from "react";
import { searchPosts, getTags, type Post } from "@/lib/catalog";
import { Articles } from "./Articles";

const sources = [["", "전체"], ["stories", "Stories"], ["github", "GitHub"]] as const;

export default function PostList({ posts, related }: { posts: Post[]; related: Record<string, Post[]> }) {
    const [query, setQuery] = useState("");
    const [tag, setTag] = useState("");
    const [source, setSource] = useState<Post["source"] | "">("");
    const [limit, setLimit] = useState(8);
    const matches = searchPosts(posts, query, tag, source);

    function reset() {
        setQuery("");
        setTag("");
        setSource("");
        setLimit(8);
    }

    return (
        <section aria-label="글 목록">
            <div className="filters">
                <div className="sources">
                    {sources.map(([value, label]) => (
                        <button key={value} type="button" aria-pressed={source === value}
                            onClick={() => { setSource(value); setLimit(8); }}>
                            {label}
                        </button>
                    ))}
                </div>
                <select aria-label="태그 선택" value={tag}
                    onChange={event => { setTag(event.target.value); setLimit(8); }}>
                    <option value="">모든 태그</option>
                    {getTags(posts).map(({ tag, count }) => (
                        <option key={tag} value={tag}>{tag} ({count})</option>
                    ))}
                </select>
                <label className="search">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="2" aria-hidden="true">
                        <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
                    </svg>
                    <input type="search" value={query} placeholder="예) 주문 날짜가 왜 달라질까?" aria-label="글 검색"
                        onChange={event => { setQuery(event.target.value); setLimit(8); }} />
                </label>
            </div>
            <div className="results">
                <span role="status">글 {matches.length}편</span>
                {(tag || query || source) && <button type="button" onClick={reset}>조건 초기화 ↺</button>}
            </div>
            <Articles posts={matches.slice(0, limit)} related={related} />
            {!matches.length && <p className="empty">일치하는 글이 없어요. 다른 검색어나 태그를 선택해 보세요.</p>}
            {matches.length > limit && (
                <button className="more" type="button" onClick={() => setLimit(limit + 8)}>더 보기 ↓</button>
            )}
        </section>
    );
}
