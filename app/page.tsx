import Link from "next/link";
import { getAllPosts } from "../lib/posts";

export default function Home() {
    const posts = getAllPosts();

    return (
        <main>
            <h1 className="text-3xl font-semibold tracking-tight">developday dev blog</h1>
            <p className="mt-3 text-sm text-zinc-300">
                React · Spring Boot · Python · Remix · Next.js
            </p>

            <ul className="mt-10 grid gap-4">
                {posts.map((p) => (
                    <li key={p.slug} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <Link href={`/posts/${p.slug}`} className="text-lg font-semibold hover:underline">
                            {p.title}
                        </Link>

                        <div className="mt-2 text-xs text-zinc-400">{p.date}</div>

                        {p.summary ? <p className="mt-3 text-sm text-zinc-200">{p.summary}</p> : null}

                        {p.tags?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5 text-xs text-zinc-300"
                                    >
                    #{t}
                  </span>
                                ))}
                            </div>
                        ) : null}
                    </li>
                ))}
            </ul>
        </main>
    );
}
import Link from "next/link";
import { getAllPosts } from "../lib/posts";

export default function Home() {
    const posts = getAllPosts();

    return (
        <main>
            <h1 className="text-3xl font-semibold tracking-tight">developday dev blog</h1>
            <p className="mt-3 text-sm text-zinc-300">
                React · Spring Boot · Python · Remix · Next.js
            </p>

            <ul className="mt-10 grid gap-4">
                {posts.map((p) => (
                    <li key={p.slug} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <Link href={`/posts/${p.slug}`} className="text-lg font-semibold hover:underline">
                            {p.title}
                        </Link>

                        <div className="mt-2 text-xs text-zinc-400">{p.date}</div>

                        {p.summary ? <p className="mt-3 text-sm text-zinc-200">{p.summary}</p> : null}

                        {p.tags?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5 text-xs text-zinc-300"
                                    >
                    #{t}
                  </span>
                                ))}
                            </div>
                        ) : null}
                    </li>
                ))}
            </ul>
        </main>
    );
}
