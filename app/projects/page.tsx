import { getAllPosts } from "@/lib/posts";
import { hasTopic, projects } from "@/lib/discovery";
import { ReadingLinks } from "../components/Connections";

export const metadata = { title: "프로젝트" };

export default function ProjectsPage() {
    const posts = getAllPosts();
    return (
        <section className="archive">
            <div className="kicker">GITHUB</div>
            <h1>프로젝트와 기술 글</h1>
            {projects.map(project => (
                <article key={project.name} className="panel">
                    <h2><a href={project.url}>{project.name} ↗</a></h2>
                    <p>{project.summary}</p>
                    <ReadingLinks posts={posts.filter(post => hasTopic(post, project.tags))} />
                </article>
            ))}
        </section>
    );
}
