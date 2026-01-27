"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type PostMeta = {
    title: string;
    date: string;
    tags: string[];
    summary: string;
    slug: string;
};

function normalize(s: string) {
    return s.trim().toLowerCase();
}

export default function PostList({ posts }: { posts: PostMeta[] }) {
    const [query, setQuery] = useState("");
    const [activeTag, setActiveTag] = useState<string | null>(null);

    const filtered = useMemo(() => {
        const q = normalize(query);

        return posts.filter((p) => {
            const matchesQuery =
                !q ||
                normalize(p.title).includes(q) ||
                normalize(p.summary ?? "").includes(q) ||
                (p.tags ?? []).some((t) => normalize(t).includes(q));

            const matchesTag = !activeTag || (p.tags ?? []).some((t) => t === activeTag);

            return matchesQuery && matchesTag;
        });
    }, [posts, query, activeTag]);

    const allTags = useMemo(() => {
        const map = new Map<string, number>();
        for (const p of posts) {
            for (const t of p.tags ?? []) {
                map.set(t, (map.get(t) ?? 0) + 1);
            }
        }
        return Array.from(map.entries())
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => (a.count === b.count ? a.tag.localeCompare(b.tag) : b.count - a.count));
    }, [posts]);

    return (
        <section className="mt-10">
            <div className="rounded-2xl border border-zinc-200/40 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-300">
                            Search
                        </label>
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="title, tag, summary..."
                            className="mt-2 w-full rounded-xl border border-zinc-200/60 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 placeholder:text-zinc-400 focus:border-zinc-300 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-white/20"
                        />
                    </div>

                    <div className="flex items-end gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setQuery("");
                                setActiveTag(null);
                            }}
                            className="h-9 rounded-xl border border-zinc-200/60 bg-white px-3 text-sm text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                            Reset
                        </button>
                        <div className="h-9 rounded-xl border border-zinc-200/60 bg-white px-3 text-sm text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200 flex items-center">
                            {filtered.length}/{posts.length}
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                    {allTags.map(({ tag, count }) => {
                        const selected = activeTag === tag;
                        return (
                            <button
                                key={tag}
                                type="button"
                                onClick={() => setActiveTag(selected ? null : tag)}
                                className={[
                                    "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition",
                                    selected
                                        ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                                        : "border-zinc-200/60 bg-white text-zinc-800 hover:bg-zinc-100 dark:border-white/10 dark:bg-black/20 dark:text-zinc-100 dark:hover:bg-white/10",
                                ].join(" ")}
                                aria-pressed={selected}
                            >
                                <span className="font-medium">#{tag}</span>
                                <span className={selected ? "text-white/80 dark:text-zinc-700" : "text-zinc-500 dark:text-zinc-400"}>
                  {count}
                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <ul className="mt-6 grid gap-4">
                {filtered.map((p) => (
                    <li
                        key={p.slug}
                        className="rounded-2xl border border-zinc-200/40 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/5"
                    >
                        <Link href={`/posts/${p.slug}`} className="text-lg font-semibold hover:underline">
                            {p.title}
                        </Link>

                        <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{p.date}</div>

                        {p.summary ? (
                            <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-200">{p.summary}</p>
                        ) : null}

                        {p.tags?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <button
                                        key={`${p.slug}-${t}`}
                                        type="button"
                                        onClick={() => setActiveTag(t)}
                                        className="rounded-full border border-zinc-200/40 bg-white px-2 py-0.5 text-xs text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-black/20 dark:text-zinc-200 dark:hover:bg-white/10"
                                        title="Filter by tag"
                                    >
                                        #{t}
                                    </button>
                                ))}
                            </div>
                        ) : null}
                    </li>
                ))}
            </ul>
        </section>
    );
}
