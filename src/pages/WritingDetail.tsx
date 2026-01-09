import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { writings } from "@/data/writings";
import { ArrowLeft } from "lucide-react";

const categoryColors: Record<string, string> = {
    essay: "text-primary",
    "lab-note": "text-orange-400",
    fragment: "text-purple-400",
    protocol: "text-blue-400",
    manifesto: "text-emerald-400",
    tool: "text-cyan-400",
    orb: "text-rose-400",
};

const WritingDetail = () => {
    const { slug } = useParams<{ slug: string }>();

    const entry = writings.find(w => w.slug === slug);

    if (!entry) {
        return (
            <Layout>
                <div className="px-6 py-12 md:px-8">
                    <div className="mx-auto max-w-3xl">
                        <Link to="/writing" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Writing
                        </Link>
                        <h1 className="font-display text-3xl text-foreground">Entry not found</h1>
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
                    <Link to="/writing" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Writing
                    </Link>

                    {/* Header */}
                    <header className="mb-12 animate-fade-up">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="font-mono text-xs text-muted-foreground">{entry.date}</span>
                            <span className={`font-mono text-xs uppercase tracking-wider ${categoryColors[entry.category] || 'text-muted-foreground'}`}>
                                {entry.category.replace("-", " ")}
                            </span>
                        </div>
                        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                            {entry.title}
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {entry.excerpt}
                        </p>
                    </header>

                    {/* Content */}
                    {entry.content && entry.content.length > 0 && (
                        <div className="prose prose-invert max-w-none space-y-6">
                            {entry.content.map((para, i) => (
                                <p key={i} className="text-foreground/90 text-lg leading-relaxed">
                                    {para}
                                </p>
                            ))}
                        </div>
                    )}

                    {/* Placeholder for full content */}
                    {(!entry.content || entry.content.length === 0) && (
                        <div className="p-8 bg-surface rounded border border-line text-center">
                            <p className="text-muted-foreground font-mono text-sm">
                                Full content coming soon...
                            </p>
                        </div>
                    )}
                </div>
            </article>
        </Layout>
    );
};

export default WritingDetail;
