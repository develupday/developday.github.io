import { getAllPosts } from "@/lib/posts";
import { postUrl } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// 변경: Stories가 GitHub 노트를 읽어갈 때 원래 Stories 글은 다시 수집하지 않는다.
export function GET() {
    const notes = getAllPosts().filter(post => post.source === "github");
    return Response.json({
        version: "https://jsonfeed.org/version/1.1",
        title: "Developday · GitHub 개발 노트",
        home_page_url: siteUrl + "/",
        feed_url: siteUrl + "/feed.json",
        language: "ko",
        items: notes.map(post => ({
            id: siteUrl + postUrl(post),
            url: siteUrl + postUrl(post),
            title: post.title,
            content_text: post.summary || post.title,
            date_published: post.date,
            tags: post.tags,
        })),
    });
}
