import Link from "next/link";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/site-shell";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/supabase/env";
import { SignOutButton } from "./sign-out-button";

export default async function AccountPage() {
  if (!hasSupabaseConfig()) {
    return (
      <PageShell>
        <main className="grid min-h-screen place-items-center bg-background px-6 pt-24 text-foreground">
          <div className="template-card max-w-xl p-8">
            <span className="font-mono text-sm text-muted">
              Supabase setup
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.055em]">
              Add Supabase credentials.
            </h1>
            <p className="mt-4 text-sm leading-6 text-muted">
              Copy .env.example to .env.local and add your Supabase project URL
              and publishable key to enable account access.
            </p>
          </div>
        </main>
      </PageShell>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    redirect("/login");
  }

  const user = data.claims;
  const email =
    typeof user.email === "string" ? user.email : "Signed-in Google user";

  return (
    <PageShell>
      <main className="min-h-screen bg-background pt-28 text-foreground">
        <section className="mx-auto grid max-w-[1120px] gap-8 px-6 py-20 lg:grid-cols-[1fr_0.8fr] lg:px-12 lg:py-28">
          <div>
            <span className="mb-5 inline-flex items-center gap-3 font-mono text-sm text-muted">
              <span className="h-px w-12 bg-foreground/25" />
              Account
            </span>
            <h1 className="text-6xl font-semibold leading-[0.9] tracking-[-0.065em] md:text-7xl">
              You are
              <br />
              signed in.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
              Google authentication is active through Supabase Auth.
            </p>
          </div>

          <div className="template-card self-end p-6">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
              Session
            </span>
            <p className="mt-5 text-2xl font-medium tracking-[-0.035em]">
              {email}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignOutButton />
              <Link
                href="/projects"
                className="inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-80"
              >
                View projects
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
