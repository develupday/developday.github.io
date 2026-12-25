import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { uniqueTags, type Post } from "./catalog";

const directory = path.join(process.cwd(), "content", "posts");
const index = path.join(process.cwd(), "content", "stories.json");

// 변경: MDX는 저장소 안의 파일만 읽는다. 이전 주소는 같은 원문을 렌더링한다.
const notes = new Map(fs.readdirSync(directory)
    .filter(file => file.endsWith(".mdx"))
    .map(file => {
        const slug = file.slice(0, -4);
        const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
        const meta: Post = {
            source: "github",
            slug,
            title: String(data.title ?? slug),
            summary: String(data.summary ?? ""),
            date: new Date(data.date).toISOString(),
            tags: uniqueTags(data.tags),
        };
        return [slug, { meta, content, aliases: uniqueTags(data.aliases) }] as const;
    }));

export function getSlugs() {
    return [...notes].flatMap(([slug, note]) => [slug, ...note.aliases]);
}

export function getPostBySlug(slug: string) {
    return notes.get(slug) ?? [...notes.values()].find(note => note.aliases.includes(slug));
}

export function getAllPosts(): Post[] {
    const stories: Post[] = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, "utf8")) : [];
    const posts = [...notes.values()].map(note => note.meta);
    return [...posts, ...stories].sort((a, b) => b.date.localeCompare(a.date));
}
