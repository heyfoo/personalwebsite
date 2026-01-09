import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const recentProjects = [
  {
    year: "2025",
    title: "Distill",
    description: "Your personal think tank",
    link: "/work",
  },
  {
    year: "2024",
    title: "Pile",
    description: "Journaling app centered around personal reflection",
    link: "/work",
  },
  {
    year: "2024",
    title: "Stats",
    description: "High-performance analytics server",
    link: "/work",
  },
];

export function RecentWork() {
  return (
    <section className="px-6 py-24 md:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h2 className="font-mono text-xs text-muted-foreground tracking-wider uppercase mb-2">
            Recent
          </h2>
          <p className="font-display text-2xl md:text-3xl text-foreground">
            Latest projects
          </p>
        </div>

        <div className="space-y-1">
          {recentProjects.map((project, index) => (
            <Link
              key={project.title}
              to={project.link}
              className="group flex items-baseline gap-4 py-4 border-b border-line hover:border-primary/30 transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
                {project.year}
              </span>
              <span className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </span>
              <span className="text-muted-foreground text-sm hidden md:inline">
                — {project.description}
              </span>
              <ArrowUpRight className="w-4 h-4 ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all" />
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/work"
            className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            View all work →
          </Link>
        </div>
      </div>
    </section>
  );
}
