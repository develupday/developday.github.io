import Link from "next/link";
import { getTags, tagUrl } from "@/lib/catalog";
import { getAllPosts } from "@/lib/posts";

export const metadata = { title: "태그" };

export default function TagsPage() {
    return (
        <section className="archive">
            <Link href="/">← 전체 글</Link>
            <h1>태그로 찾아보기</h1>
            <div className="tags">
                {getTags(getAllPosts()).map(({ tag, count }) => (
                    <Link key={tag} href={tagUrl(tag)} prefetch={false}>#{tag} <strong>{count}</strong></Link>
                ))}
            </div>
        </section>
    );
}
