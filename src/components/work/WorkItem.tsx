import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Project } from "@/data/projects";

interface WorkItemProps {
  project: Project;
  index: number;
}

// Convert title to URL-friendly slug
const titleToSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function WorkItem({ project, index }: WorkItemProps) {
  const slug = titleToSlug(project.title);

  return (
    <Link
      to={`/work/${slug}`}
      className="group flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 py-5 border-b border-line hover:border-primary/30 transition-all"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
        {project.year}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <h3 className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          {project.stars && (
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Star className="w-3 h-3" />
              {project.stars.toLocaleString()}
            </span>
          )}
        </div>
        <p className="text-muted-foreground text-sm">
          {project.tagline}
        </p>
      </div>

      <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0 hidden md:block" />
    </Link>
  );
}

