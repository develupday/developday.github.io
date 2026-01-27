import { getAllPosts } from "../lib/posts";
import PostList from "./components/PostList";

export default function Home() {
    const posts = getAllPosts();

    return (
        <main>
            <h1 className="text-3xl font-semibold tracking-tight">developday dev blog</h1>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                React · Spring Boot · Python · Remix · Next.js
            </p>

            <PostList posts={posts} />
        </main>
    );
}
