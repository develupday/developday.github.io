import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

/**
 * GitHub Actions(=next build)에서 타입체크가 엄격하게 돌아가며
 * rehype-pretty-code의 타입과 next-mdx-remote options 타입이 충돌하는 케이스가 있음.
 * 런타임 동작에는 문제가 없으므로 options를 any로 캐스팅해 타입충돌만 회피한다.
 */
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
    // Next 버전에 따라 params가 Promise로 전달되는 케이스가 있어서 안전하게 처리
    params: { slug: string } | Promise<{ slug: string }>;
}) {
    const resolvedParams = await Promise.resolve(params);
    const slug = resolvedParams.slug;

    const { meta, content } = getPostBySlug(slug);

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
