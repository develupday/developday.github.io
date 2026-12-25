import fs from "node:fs";
import OrderKeys from "@/examples/OrderKeys";
import OrderTime from "@/examples/OrderTime";
import RestoreFocus from "@/examples/RestoreFocus";
import { getAllPosts } from "@/lib/posts";
import { hasTopic, labs, repository } from "@/lib/discovery";
import { ReadingLinks } from "../components/Connections";

export const metadata = { title: "코드 실습실" };
const demos = { keys: OrderKeys, clock: OrderTime, focus: RestoreFocus };

export default function LabsPage() {
    const posts = getAllPosts();
    return (
        <section className="archive">
            <div className="kicker">REACT LAB</div>
            <h1>코드 실습실</h1>
            {labs.map(lab => {
                const Demo = demos[lab.id as keyof typeof demos];
                const source = fs.readFileSync(`examples/${lab.file}`, "utf8");
                return (
                    <article className="panel lab" id={lab.id} key={lab.id}>
                        <h2>{lab.title}</h2>
                        <Demo />
                        <details>
                            <summary>실행 중인 소스 보기</summary>
                            <pre><code>{source}</code></pre>
                            <a href={`${repository}/blob/main/examples/${lab.file}`}>GitHub에서 열기 ↗</a>
                        </details>
                        <ReadingLinks posts={posts.filter(post => hasTopic(post, lab.tags))} />
                    </article>
                );
            })}
        </section>
    );
}
