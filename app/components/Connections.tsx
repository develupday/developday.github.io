import Link from "next/link";
import { postUrl, type Post } from "@/lib/catalog";
import { hasTopic, labs, projects } from "@/lib/discovery";

export function ReadingLinks({ posts }: { posts: Post[] }) {
    return (
        <ul className="reading">
            {posts.map(post => (
                <li key={postUrl(post)}>
                    {post.source === "github" ? <Link href={postUrl(post)}>{post.title} →</Link>
                        : <a href={postUrl(post)}>{post.title} ↗</a>}
                </li>
            ))}
        </ul>
    );
}

export function Connections({ post, related }: { post: Post; related?: Post[] }) {
    const lab = labs.find(item => hasTopic(post, item.tags));
    const project = projects.find(item => hasTopic(post, item.tags));
    return (
        <div className="connections">
            {lab && <Link href={`/labs/#${lab.id}`}>예제 실행 →</Link>}
            {project && <a href={project.url}>{project.name} 저장소 ↗</a>}
            {!!related?.length && (
                <details>
                    <summary>AI 추천 글</summary>
                    <ReadingLinks posts={related} />
                </details>
            )}
        </div>
    );
}
