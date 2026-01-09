import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center px-6 md:px-8">
      <div className="mx-auto max-w-4xl w-full">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0ms' }}>
            <p className="font-mono text-xs text-primary tracking-wider uppercase">
              ideas, work and experiments
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-foreground">
              Sharing my interest in a little bit of everything
            </h1>
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed reading-width animate-fade-up" style={{ animationDelay: '100ms' }}>
            Mostly— technology, design and science. Building products, doing research, 
            and designing things that bridge the gap between ideas and reality.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-mono text-sm rounded hover:bg-primary/90 transition-colors"
            >
              View work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/philosophy"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-line text-foreground font-mono text-sm rounded hover:border-primary hover:text-primary transition-colors"
            >
              Read philosophy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
