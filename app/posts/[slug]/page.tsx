import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

const mdxOptions = {
    mdxOptions: {
        rehypePlugins: [
            [
                rehypePrettyCode as any,
                {
                    theme: "github-dark",
                    keepBackground: false,
                },
            ],
        ],
    },
} as any;

export default async function PostPage({
                                           params,
                                       }: {
    params: { slug: string } | Promise<{ slug: string }>;
}) {
    const resolvedParams = await Promise.resolve(params);
    const slug = resolvedParams.slug;

    const { meta, content } = getPostBySlug(slug);

    return (
        <main>
            <Link
                href="/"
                className="text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
                ← Home
            </Link>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight">{meta.title}</h1>
            <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{meta.date}</div>

            {meta.tags?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                    {meta.tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-zinc-200/30 bg-zinc-50 px-2 py-0.5 text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                        >
              #{t}
            </span>
                    ))}
                </div>
            ) : null}

            <article className="prose mt-10 max-w-none prose-pre:border prose-pre:border-zinc-200/40 prose-pre:bg-zinc-50 dark:prose-invert dark:prose-pre:border-white/10 dark:prose-pre:bg-white/5">
                <MDXRemote source={content} options={mdxOptions} />
            </article>
        </main>
    );
}
