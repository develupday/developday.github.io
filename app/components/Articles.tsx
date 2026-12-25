import { Connections } from "./Connections";
import Link from "next/link";
import { postUrl, tagUrl, type Post } from "@/lib/catalog";

const format = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
});

export function Byline({ post }: { post: Post }) {
    return (
        <div className="byline">
            <strong>{post.source === "stories" ? "Stories" : "GitHub"}</strong>
            <time dateTime={post.date}>{format.format(new Date(post.date)).replaceAll("-", ". ")}</time>
        </div>
    );
}

export function Tags({ post }: { post: Post }) {
    return (
        <div className="tags">
            {post.tags.map(tag => <Link key={tag} href={tagUrl(tag)} prefetch={false}>#{tag}</Link>)}
        </div>
    );
}

export function Articles({ posts, related }: { posts: Post[]; related?: Record<string, Post[]> }) {
    return (
        <ul className="articles">
            {posts.map(post => (
                <li key={postUrl(post)}>
                    <Byline post={post} />
                    <article>
                        <h2>
                            {post.source === "stories"
                                ? <a href={postUrl(post)}>{post.title} <span>↗</span></a>
                                : <Link href={postUrl(post)}>{post.title} <span>→</span></Link>}
                        </h2>
                        {post.summary && <p>{post.summary}</p>}
                        <Tags post={post} />
                        <Connections post={post} related={related?.[postUrl(post)]} />
                    </article>
                </li>
            ))}
        </ul>
    );
}
