import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

const ProjectDetail = () => {
    const { slug } = useParams<{ slug: string }>();

    // Convert title to slug format for matching
    const project = projects.find(p =>
        p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === slug
    );

    if (!project) {
        return (
            <Layout>
                <div className="px-6 py-12 md:px-8">
                    <div className="mx-auto max-w-3xl">
                        <Link to="/work" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Work
                        </Link>
                        <h1 className="font-display text-3xl text-foreground">Project not found</h1>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <article className="px-6 py-12 md:px-8">
                <div className="mx-auto max-w-3xl">
                    {/* Back link */}
                    <Link to="/work" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Work
                    </Link>

                    {/* Header */}
                    <header className="mb-12 animate-fade-up">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
                            <span className={`px-2 py-1 rounded text-xs font-mono ${project.status === "Shipped" ? "bg-emerald-500/20 text-emerald-400" :
                                    project.status === "Active" ? "bg-blue-500/20 text-blue-400" :
                                        project.status === "Prototype" ? "bg-yellow-500/20 text-yellow-400" :
                                            project.status === "Experimental" ? "bg-purple-500/20 text-purple-400" :
                                                project.status === "Failed" ? "bg-red-500/20 text-red-400" :
                                                    project.status === "Venture" ? "bg-cyan-500/20 text-cyan-400" :
                                                        "bg-gray-500/20 text-gray-400"
                                }`}>
                                {project.status}
                            </span>
                        </div>
                        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-3">
                            {project.title}
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {project.tagline}
                        </p>
                    </header>

                    {/* Links */}
                    {(project.link || project.github) && (
                        <div className="flex gap-4 mb-12">
                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Visit Project
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 border border-line text-foreground rounded hover:border-primary hover:text-primary transition-colors"
                                >
                                    <Github className="w-4 h-4" />
                                    Source Code
                                </a>
                            )}
                        </div>
                    )}

                    {/* Description */}
                    <div className="prose prose-invert max-w-none mb-12">
                        <p className="text-foreground/90 text-lg leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Contributions */}
                    {project.contributions && project.contributions.length > 0 && (
                        <section className="mb-12">
                            <h2 className="font-display text-xl text-foreground mb-4">Key Contributions</h2>
                            <ul className="space-y-2">
                                {project.contributions.map((contribution, i) => (
                                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                        <span className="text-primary mt-1">→</span>
                                        {contribution}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                        <section>
                            <h2 className="font-display text-xl text-foreground mb-4">Technologies & Domains</h2>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 bg-surface border border-line rounded text-sm font-mono text-muted-foreground"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </article>
        </Layout>
    );
};

export default ProjectDetail;
