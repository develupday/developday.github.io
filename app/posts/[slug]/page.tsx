import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

const mdxOptions = {
    mdxOptions: {
        rehypePlugins: [
            [
                rehypePrettyCode,
                {
                    theme: "github-dark",
                    keepBackground: false,
                },
            ],
        ],
    },
};

export default function PostPage({ params }: { params: { slug: string } }) {
    const { meta, content } = getPostBySlug(params.slug);

    return (
        <main>
            <Link href="/" className="text-sm text-zinc-300 hover:text-white">
                ← Home
            </Link>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight">{meta.title}</h1>
            <div className="mt-2 text-sm text-zinc-400">{meta.date}</div>

            {meta.tags?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                    {meta.tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-200"
                        >
              #{t}
            </span>
                    ))}
                </div>
            ) : null}

            <article className="prose prose-invert mt-10 max-w-none prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10">
                <MDXRemote source={content} options={mdxOptions} />
            </article>
        </main>
    );
}
