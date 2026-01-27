import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
    const { meta, content } = getPostBySlug(params.slug);

    return (
        <main>
            <Link href="/" className="text-sm text-zinc-300 hover:text-white">
                ← Home
            </Link>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight">{meta.title}</h1>
            <div className="mt-2 text-sm text-zinc-400">{meta.date}</div>

            <article className="prose prose-invert mt-10 max-w-none prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10">
                <MDXRemote source={content} />
            </article>
        </main>
    );
}
