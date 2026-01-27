import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
      <main style={{ maxWidth: 760, margin: "40px auto", padding: "0 16px" }}>
        <h1 style={{ fontSize: 32, marginBottom: 16 }}>developday dev blog</h1>
        <p style={{ marginBottom: 24 }}>React / Spring Boot / Python / Remix / Next.js</p>

        <ul style={{ display: "grid", gap: 12, padding: 0, listStyle: "none" }}>
          {posts.map((p) => (
              <li key={p.slug} style={{ border: "1px solid #3333", borderRadius: 12, padding: 16 }}>
                <Link href={`/posts/${p.slug}`} style={{ fontSize: 18, fontWeight: 700 }}>
                  {p.title}
                </Link>
                <div style={{ opacity: 0.7, marginTop: 6 }}>{p.date}</div>
                {p.summary && <p style={{ marginTop: 10 }}>{p.summary}</p>}
                {p.tags?.length ? (
                    <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.tags.map((t) => (
                          <span key={t} style={{ fontSize: 12, opacity: 0.8 }}>
                    #{t}
                  </span>
                      ))}
                    </div>
                ) : null}
              </li>
          ))}
        </ul>
      </main>
  );
}
