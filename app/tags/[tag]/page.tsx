import Link from "next/link";
import { getAllTags, getPostsByTag } from "../../../lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllTags().map(({ tag }) => ({ tag }));
}

export default async function TagDetailPage({
                                                params,
                                            }: {
    params: { tag: string } | Promise<{ tag: string }>;
}) {
    const resolvedParams = await Promise.resolve(params);
    const tag = decodeURIComponent(resolvedParams.tag);

    const posts = getPostsByTag(tag);

    return (
        <main>
            <Link
                href="/tags"
                className="text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
                ← Tags
            </Link>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight">#{tag}</h1>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                {posts.length} posts
            </p>

            <ul className="mt-10 grid gap-4">
                {posts.map((p) => (
                    <li key={p.slug} className="rounded-2xl border border-zinc-200/40 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/5">
                        <Link href={`/posts/${p.slug}`} className="text-lg font-semibold hover:underline">
                            {p.title}
                        </Link>

                        <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{p.date}</div>

                        {p.summary ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-200">{p.summary}</p> : null}

                        {p.tags?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <Link
                                        key={`${p.slug}-${t}`}
                                        href={`/tags/${encodeURIComponent(t)}`}
                                        className="rounded-full border border-zinc-200/40 bg-white px-2 py-0.5 text-xs text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-black/20 dark:text-zinc-200 dark:hover:bg-white/10"
                                    >
                                        #{t}
                                    </Link>
                                ))}
                            </div>
                        ) : null}
                    </li>
                ))}
            </ul>
        </main>
    );
}
