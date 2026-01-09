import { Layout } from "@/components/layout/Layout";
import { projects, ProjectCategory } from "@/data/projects";
import { WorkItem } from "@/components/work/WorkItem";

const sectionConfig: { category: ProjectCategory; title: string; description: string }[] = [
  {
    category: "research-lab",
    title: "Research Lab Ventures",
    description: "Founder-ready research charters—labs I'm building or would fund."
  },
  {
    category: "active-project",
    title: "Active Projects",
    description: "Currently shipping and iterating."
  },
  {
    category: "zero-cost",
    title: "Zero-Cost Innovation",
    description: "Built with scrap, genius, and no budget. The bootstrap manifesto in action."
  },
  {
    category: "experimental",
    title: "Experimental Orbs",
    description: "Conceptual explorations and provocations."
  },
  {
    category: "failed",
    title: "The Graveyard",
    description: "Failed projects with post-mortems. Failure is a dataset—hiding it is fraud."
  },
  {
    category: "archived",
    title: "Archive",
    description: "Historical artifacts and digital archaeology."
  }
];

const Work = () => {
  // Group projects by category, defaulting uncategorized to "active-project"
  const groupedProjects = projects.reduce((acc, project) => {
    const cat = project.category || "active-project";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(project);
    return acc;
  }, {} as Record<string, typeof projects>);

  return (
    <Layout>
      <div className="px-6 py-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <header className="mb-16 animate-fade-up">
            <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              Highlights
            </h1>
            <p className="text-lg text-muted-foreground reading-width">
              The complete archive: research ventures, shipped products, zero-cost builds,
              experimental provocations, and instructive failures. Not a resume—a war room.
            </p>
          </header>

          {/* Categorized Projects */}
          {sectionConfig.map((section) => {
            const sectionProjects = groupedProjects[section.category];
            if (!sectionProjects || sectionProjects.length === 0) return null;

            return (
              <section key={section.category} className="mb-16">
                <div className="mb-6 pb-4 border-b border-primary/20">
                  <h2 className="font-display text-xl md:text-2xl text-foreground mb-1">
                    {section.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </div>
                <div className="space-y-0">
                  {sectionProjects.map((project, index) => (
                    <WorkItem key={project.title} project={project} index={index} />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Timeline marker */}
          <div className="mt-12 pt-8 border-t border-line">
            <p className="font-mono text-xs text-muted-foreground">
              2003 — The beginning (a 300-line Perl script)
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Work;

