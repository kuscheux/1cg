import { PageShell } from "@/components/site-shell";

export default function CareersPage() {
  return (
    <PageShell>
      <main className="pt-16">
        <section className="page-hero px-6 py-28 text-foreground lg:px-12 lg:py-36">
          <div className="relative mx-auto max-w-[1400px]">
            <p className="font-mono text-sm uppercase tracking-[0.08em] text-muted">Careers</p>
            <h1 className="mt-6 max-w-6xl text-6xl font-semibold leading-[0.92] tracking-[-0.07em] md:text-8xl">
              Build glass work across the Southeast.
            </h1>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1400px] gap-4 px-6 py-20 md:grid-cols-2 xl:grid-cols-4 lg:px-12">
          {["Field Roles", "Shop Roles", "Project Management", "Resume Submission"].map((item, index) => (
            <div key={item} className="template-card min-h-56 p-7">
              <span className="font-mono text-xs text-muted">0{index + 1}</span>
              <h2 className="mt-10 text-3xl font-semibold tracking-[-0.055em]">{item}</h2>
            </div>
          ))}
        </section>
      </main>
    </PageShell>
  );
}
