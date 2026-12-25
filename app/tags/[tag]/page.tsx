import Link from "next/link";
import { notFound } from "next/navigation";
import { filterPosts, getTags, tagSlug } from "@/lib/catalog";
import { getAllPosts } from "@/lib/posts";
import { Articles } from "@/app/components/Articles";

type Props = { params: Promise<{ tag: string }> };
export const dynamicParams = false;
const posts = getAllPosts();
const tags = getTags(posts);

export function generateStaticParams() {
    return tags.map(({ tag }) => ({ tag: tagSlug(tag) }));
}

async function resolveTag(params: Props["params"]) {
    const slug = decodeURIComponent((await params).tag);
    return tags.find(({ tag }) => tagSlug(tag) === slug)?.tag ?? notFound();
}

export async function generateMetadata({ params }: Props) {
    return { title: `#${await resolveTag(params)}` };
}

export default async function TagDetailPage({ params }: Props) {
    const tag = await resolveTag(params);
    return (
        <section className="archive">
            <Link href="/tags/">← 모든 태그</Link>
            <h1>#{tag}</h1>
            <Articles posts={filterPosts(posts, "", tag)} />
        </section>
    );
}
