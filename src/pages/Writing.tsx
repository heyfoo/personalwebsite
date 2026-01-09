import { Layout } from "@/components/layout/Layout";
import { writings } from "@/data/writings";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const categoryColors: Record<string, string> = {
  essay: "text-primary",
  "lab-note": "text-orange-400",
  fragment: "text-purple-400",
  protocol: "text-blue-400",
  manifesto: "text-emerald-400",
  tool: "text-cyan-400",
  orb: "text-rose-400",
};

const Writing = () => {
  return (
    <Layout>
      <div className="px-6 py-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          <header className="mb-16 animate-fade-up">
            <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4">Writing</h1>
            <p className="text-lg text-muted-foreground reading-width">
              Raw thinking and ongoing intellectual output. Notes, reflections, protocols, lab notes, and exploratory fragments.
            </p>
          </header>

          <section className="space-y-0">
            {writings.map((entry, index) => (
              <Link
                key={entry.slug}
                to={`/writing/${entry.slug}`}
                className="group flex items-start gap-4 py-6 border-b border-line hover:border-primary/30 transition-colors animate-fade-up"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 flex-wrap mb-2">
                    <span className="font-mono text-xs text-muted-foreground w-16 shrink-0">{entry.date}</span>
                    <span className={cn("font-mono text-[10px] uppercase tracking-wider", categoryColors[entry.category])}>
                      {entry.category.replace("-", " ")}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors mb-1">{entry.title}</h3>
                  <p className="text-muted-foreground text-sm">{entry.excerpt}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0 mt-2" />
              </Link>
            ))}
          </section>

          <div className="mt-16 p-8 bg-surface rounded border border-line">
            <p className="font-mono text-xs text-primary tracking-wider uppercase mb-2">The Footer Truth</p>
            <p className="text-foreground italic">
              "All of this is a performance. The greatest trick the rebel genius pulls is convincing the world—and sometimes himself—that the persona is real. The work, however, is indelible. Focus on the work."
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Writing;

