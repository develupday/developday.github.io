import { getAllPosts, getRelated } from "@/lib/posts";
import { postUrl, storiesUrl } from "@/lib/catalog";
import PostList from "./components/PostList";
import CodeArt from "./components/CodeArt";

export default function Home() {
    const posts = getAllPosts();
    const latest = posts.find(post => post.source === "stories");
    return (
        <>
            <section className="hero">
                <div>
                    <div className="kicker">{latest ? "LATEST STORY" : "DEVELOPDAY"}</div>
                    <h1>{latest?.title ?? "개발 노트"}</h1>
                    <a href={latest ? postUrl(latest) : storiesUrl}>
                        {latest ? "Stories에서 읽기" : "Stories 전체 글 보기"} <span>↗</span>
                    </a>
                </div>
                <CodeArt />
            </section>
            <PostList posts={posts} related={getRelated()} />
        </>
    );
}
