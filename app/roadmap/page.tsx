import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { hasTopic, labs, tracks } from "@/lib/discovery";
import { ReadingLinks } from "../components/Connections";

export const metadata = { title: "기술별 학습 로드맵" };

export default function Roadmap() {
    const posts = getAllPosts();
    return (
        <section className="archive">
            <div className="kicker">LEARNING PATHS</div>
            <h1>기술별 학습 로드맵</h1>
            <div className="tracks">
                {tracks.map(track => (
                    <article key={track.name} className="panel">
                        <h2>{track.name}</h2>
                        {track.steps.map(([name, ...topics], index) => {
                            const matches = posts.filter(post => hasTopic(post, topics));
                            return (
                                <section key={name}>
                                    <h3><span>0{index + 1}</span> {name}</h3>
                                    {matches.length ? <ReadingLinks posts={matches} /> : <p>연결된 글이 아직 없습니다.</p>}
                                    {labs.filter(lab => lab.tags.some(tag => topics.includes(tag))).map(lab =>
                                        <Link key={lab.id} href={`/labs/#${lab.id}`}>실습 · {lab.title} →</Link>)}
                                </section>
                            );
                        })}
                    </article>
                ))}
            </div>
        </section>
    );
}
