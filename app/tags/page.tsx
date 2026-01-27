import Link from "next/link";
import { getAllTags } from "../../lib/posts";

export const dynamic = "error";

export default function TagsPage() {
    const tags = getAllTags();

    return (
        <main>
            <h1 className="text-3xl font-semibold tracking-tight">Tags</h1>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                글에 붙은 태그들을 모아봤어요.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
                {tags.map(({ tag, count }) => (
                    <Link
                        key={tag}
                        href={`/tags/${encodeURIComponent(tag)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-200/40 bg-zinc-50 px-3 py-1 text-sm text-zinc-800 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10"
                    >
                        <span className="font-medium">#{tag}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">{count}</span>
                    </Link>
                ))}
            </div>
        </main>
    );
}
