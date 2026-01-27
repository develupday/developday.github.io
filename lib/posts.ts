import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
    title: string;
    date: string;
    tags: string[];
    summary: string;
    slug: string;
};

export function getAllPosts(): PostMeta[] {
    const files = fs.existsSync(POSTS_DIR)
        ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"))
        : [];

    const posts = files.map((file) => {
        const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
        const { data } = matter(raw);

        const slug = file.replace(/\.mdx$/, "");
        return {
            title: String(data.title ?? slug),
            date: String(data.date ?? ""),
            tags: (data.tags ?? []) as string[],
            summary: String(data.summary ?? ""),
            slug,
        };
    });

    return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): { meta: PostMeta; content: string } {
    const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);

    return {
        meta: {
            title: String(data.title ?? slug),
            date: String(data.date ?? ""),
            tags: (data.tags ?? []) as string[],
            summary: String(data.summary ?? ""),
            slug,
        },
        content,
    };
}
