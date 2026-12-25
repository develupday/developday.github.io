import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getPostBySlug, getSlugs, getRelated } from "@/lib/posts";
import { postUrl, storiesUrl } from "@/lib/catalog";
import { Connections } from "@/app/components/Connections";
import { Byline, Tags } from "@/app/components/Articles";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
    return getSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
    const note = getPostBySlug((await params).slug);
    if (!note) notFound();
    return {
        title: note.meta.title,
        description: note.meta.summary,
        alternates: { canonical: postUrl(note.meta) },
    };
}

export default async function PostPage({ params }: Props) {
    const note = getPostBySlug((await params).slug);
    if (!note) notFound();
    const { meta, content } = note;
    return (
        <article className="note">
            <Link href="/">← 전체 글</Link>
            <h1>{meta.title}</h1>
            <Byline post={meta} />
            <Tags post={meta} />
            <Connections post={meta} related={getRelated()[postUrl(meta)]} />
            <div className="prose">
                <MDXRemote source={content} options={{
                    mdxOptions: {
                        rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]],
                    },
                }} />
            </div>
            <a href={storiesUrl}>Developday Stories에서 더 읽기 ↗</a>
        </article>
    );
}
