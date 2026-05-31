import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site-shell";

export default function FacilityPage() {
  return (
    <PageShell>
      <main className="pt-16">
        <section className="noise-overlay section-grid relative overflow-hidden bg-black px-6 py-32 text-white lg:px-12 lg:py-44">
          <video src="/videos/1cg-install-timeline.mp4" autoPlay muted loop playsInline className="ai-photo-video absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-black/68" />
          <div className="relative mx-auto max-w-[1400px]">
            <p className="font-mono text-sm uppercase tracking-[0.08em] text-white/55">Facility</p>
            <h1 className="mt-6 max-w-6xl text-6xl font-semibold leading-[0.9] tracking-[-0.07em] md:text-8xl">
              100,000 sq. ft. fabrication control.
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-white/60">
              Charlotte fabrication capacity gives 1CG greater control over
              quality, schedule, staging, repeatability, and project delivery.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1400px] gap-4 px-6 py-20 md:grid-cols-3 lg:px-12">
          {["Capabilities", "Quality Control", "Tour Request"].map((item, index) => (
            <Link key={item} href="/contact" className="template-card min-h-64 p-7 transition hover:shadow-[0_24px_80px_rgba(10,12,16,0.10)]">
              <span className="font-mono text-xs text-muted">0{index + 1}</span>
              <h2 className="mt-10 text-4xl font-semibold tracking-[-0.06em]">{item}</h2>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                Contact 1CG <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </section>
      </main>
    </PageShell>
  );
}
