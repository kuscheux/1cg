"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function LoginForm({ isConfigured }: { isConfigured: boolean }) {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function signInWithGoogle() {
    setError("");

    if (!isConfigured) {
      setError("Add your Supabase URL and publishable key before signing in.");
      return;
    }

    setIsLoading(true);
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback?next=/account`;

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (signInError) {
      setError(signInError.message);
      setIsLoading(false);
    }
  }

  return (
    <div className="template-card grid gap-5 p-5 md:p-6">
      <button
        type="button"
        onClick={signInWithGoogle}
        disabled={isLoading}
        className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-5 text-sm font-medium text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <Loader2 size={17} className="animate-spin" />
        ) : (
          <span className="grid size-5 place-items-center rounded-full bg-black text-[11px] font-semibold text-white">
            G
          </span>
        )}
        Continue with Google
        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-0.5"
        />
      </button>

      {!isConfigured ? (
        <div className="rounded-lg border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100/80">
          Supabase is wired in, but environment variables are not set yet. Copy
          <span className="font-mono text-amber-50"> .env.example </span>
          to
          <span className="font-mono text-amber-50"> .env.local </span>
          and add your project URL and publishable key.
        </div>
      ) : null}

      {error ? (
        <div className="rounded-lg border border-red-400/20 bg-red-400/10 p-4 text-sm leading-6 text-red-100/80">
          {error}
        </div>
      ) : null}
    </div>
  );
}
