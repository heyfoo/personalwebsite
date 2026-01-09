import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { philosophyOrbs } from "@/data/philosophyData";
import { ArrowLeft } from "lucide-react";

const OrbDetail = () => {
    const { slug } = useParams<{ slug: string }>();

    // Match orb by converting path to slug format
    const orb = philosophyOrbs.find(o =>
        o.path.toLowerCase().replace(/\//g, '-').replace(/^-/, '') === slug
    );

    if (!orb) {
        return (
            <Layout>
                <div className="px-6 py-12 md:px-8">
                    <div className="mx-auto max-w-3xl">
                        <Link to="/philosophy" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Philosophy
                        </Link>
                        <h1 className="font-display text-3xl text-foreground">Orb not found</h1>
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
                    <Link to="/philosophy" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Philosophy
                    </Link>

                    {/* Header */}
                    <header className="mb-12 animate-fade-up">
                        <p className="font-mono text-xs text-primary tracking-wider mb-2">
                            {orb.path}
                        </p>
                        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                            {orb.title}
                        </h1>
                        <p className="text-xl text-muted-foreground mb-6">
                            {orb.description}
                        </p>

                        {/* Tag Cloud */}
                        <div className="flex flex-wrap gap-2">
                            {orb.tagCloud.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 bg-surface border border-line rounded text-sm font-mono text-muted-foreground"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </header>

                    {/* Essays */}
                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-8 pb-4 border-b border-primary/30">
                            Essays in this Orb
                        </h2>
                        <div className="space-y-8">
                            {orb.essays.map((essay) => (
                                <article key={essay.title} className="p-6 bg-surface rounded border border-line">
                                    <div className="flex items-baseline gap-3 flex-wrap mb-2">
                                        <h3 className="font-display text-xl text-foreground">
                                            {essay.title}
                                        </h3>
                                        {essay.wordCount && (
                                            <span className="font-mono text-xs text-muted-foreground">
                                                {essay.wordCount} words
                                            </span>
                                        )}
                                    </div>
                                    {essay.subtitle && (
                                        <p className="text-muted-foreground italic mb-3">
                                            {essay.subtitle}
                                        </p>
                                    )}
                                    <p className="text-foreground/80 mb-4">
                                        {essay.excerpt}
                                    </p>
                                    {essay.content && essay.content.length > 0 && (
                                        <div className="space-y-3 pt-4 border-t border-line/50">
                                            {essay.content.map((para, i) => (
                                                <p key={i} className="text-muted-foreground text-sm leading-relaxed pl-4 border-l border-primary/30">
                                                    {para}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
            </article>
        </Layout>
    );
};

export default OrbDetail;
