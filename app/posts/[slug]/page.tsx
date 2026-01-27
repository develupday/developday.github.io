import { getAllPosts, getPostBySlug } from "@/lib/posts";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";

const mdxOptions = {
    mdxOptions: {
        rehypePlugins: [
            [
                rehypePrettyCode,
                {
                    theme: "github-dark",
                },
            ],
        ],
    },
};

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
    const { meta, content } = getPostBySlug(params.slug);

    return (
        <main style={{ maxWidth: 760, margin: "40px auto", padding: "0 16px" }}>
            <Link href="/">← Home</Link>

            <h1 style={{ fontSize: 34, marginTop: 18 }}>{meta.title}</h1>
            <div style={{ opacity: 0.7, marginTop: 8 }}>{meta.date}</div>

            <article style={{ marginTop: 24, lineHeight: 1.8 }}>

                <MDXRemote source={content} options={mdxOptions} />
            </article>
        </main>
    );
}
