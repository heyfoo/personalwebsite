import { Layout } from "@/components/layout/Layout";
import { philosophyOrbs, primeAxioms } from "@/data/philosophyData";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Convert orb path to URL-friendly slug
const pathToSlug = (path: string) =>
  path.toLowerCase().replace(/\//g, '-').replace(/^-/, '');

const Philosophy = () => {
  return (
    <Layout>
      <article className="px-6 py-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <header className="mb-16 animate-fade-up">
            <p className="font-mono text-xs text-primary tracking-wider uppercase mb-4">
              The Core Orbs
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Philosophy as Operating System
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Not blog posts. Essays. Long-form explorations of epistemology, computation,
              aesthetics, and tradecraft. Each orb is a constellation of interconnected ideas.
            </p>
          </header>

          {/* Prime Axioms */}
          <section className="mb-20 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <h2 className="font-display text-2xl text-foreground mb-6 pb-4 border-b border-primary/30">
              The Prime Axioms
            </h2>
            <div className="space-y-6">
              {primeAxioms.map((axiom) => (
                <div key={axiom.number} className="flex gap-4">
                  <span className="font-mono text-primary text-sm shrink-0">
                    [{axiom.number}]
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">
                      {axiom.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {axiom.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Orbs */}
          {philosophyOrbs.map((orb, orbIndex) => (
            <section
              key={orb.path}
              className="mb-16 animate-fade-up"
              style={{ animationDelay: `${(orbIndex + 2) * 100}ms` }}
            >
              {/* Orb Header - Clickable Link */}
              <Link
                to={`/philosophy/orb/${pathToSlug(orb.path)}`}
                className="block group mb-6 p-6 bg-surface rounded border border-line hover:border-primary/50 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-primary tracking-wider mb-2">
                      {orb.path}
                    </p>
                    <h2 className="font-display text-2xl text-foreground group-hover:text-primary transition-colors mb-2">
                      {orb.title}
                    </h2>
                    <p className="text-muted-foreground text-sm mb-4">
                      {orb.description}
                    </p>

                    {/* Tag Cloud */}
                    <div className="flex flex-wrap gap-2">
                      {orb.tagCloud.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-background border border-line rounded text-xs font-mono text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                      {orb.tagCloud.length > 4 && (
                        <span className="px-2 py-1 text-xs font-mono text-muted-foreground">
                          +{orb.tagCloud.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0" />
                </div>
              </Link>

              {/* Essays List - As Links */}
              <div className="space-y-2 pl-4 border-l-2 border-line">
                {orb.essays.map((essay) => (
                  <Link
                    key={essay.title}
                    to={`/philosophy/orb/${pathToSlug(orb.path)}`}
                    className="group flex items-start gap-3 py-3 hover:bg-surface/50 -ml-4 pl-4 pr-2 rounded transition-colors"
                  >
                    <span className="mt-1 text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                      →
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-3 flex-wrap mb-1">
                        <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">
                          {essay.title}
                        </h3>
                        {essay.wordCount && (
                          <span className="font-mono text-xs text-muted-foreground">
                            {essay.wordCount} words
                          </span>
                        )}
                      </div>
                      {essay.subtitle && (
                        <p className="text-sm text-muted-foreground italic">
                          {essay.subtitle}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {/* Footer Quote */}
          <div className="mt-16 p-8 bg-surface rounded border border-line">
            <blockquote className="text-foreground/90 italic text-lg leading-relaxed">
              "The best interface is one where the boundary between thought and artifact
              dissolves completely."
            </blockquote>
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              — Principle of Design Engineering
            </p>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default Philosophy;
