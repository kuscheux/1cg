import { PageShell } from "@/components/site-shell";
import { ProjectExplorer } from "@/components/project-explorer";
import { markets, projects, regions } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <PageShell>
      <main className="pt-16">
        <section className="page-hero px-6 py-28 text-foreground lg:px-12 lg:py-36">
          <div className="relative mx-auto max-w-[1400px]">
            <p className="font-mono text-sm uppercase tracking-[0.08em] text-muted">
              Projects
            </p>
            <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-[0.92] tracking-[-0.07em] md:text-8xl">
              Built Across the Southeast
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-muted">
              Explore 1CG&apos;s commercial glazing, facade, storefront, curtain
              wall, interior glass, education, healthcare, civic, hospitality,
              residential, mixed-use, industrial, and transportation projects.
            </p>
          </div>
        </section>
        <ProjectExplorer projects={projects} regions={regions} markets={markets} />
      </main>
    </PageShell>
  );
}
