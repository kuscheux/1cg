"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const nav = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Markets", "/markets"],
  ["Facility", "/facility"],
  ["Contact", "/contact"],
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed left-1/2 top-4 z-50 w-[92%] max-w-4xl -translate-x-1/2 transition-all duration-300"
    >
      <nav
        className={`mx-auto transition-all duration-300 ${
          isScrolled || isOpen
            ? "rounded-full border border-border bg-background/82 shadow-[0_24px_80px_rgba(10,12,16,0.10)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between px-2 pl-5 transition-all duration-300">
          <Link href="/" className="group flex items-center">
            <Image
              src={isScrolled || isOpen ? "/logo/1cg-line.svg" : "/logo/1cg-line-white.svg"}
              alt="1CG"
              width={120}
              height={72}
              priority
              className="h-auto w-[76px] transition duration-300"
            />
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.slice(1).map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`group relative text-sm transition ${
                  isScrolled
                    ? "text-muted hover:text-foreground"
                    : "text-white/76 hover:text-white"
                }`}
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition ${
                isScrolled
                  ? "bg-foreground text-background hover:opacity-80"
                  : "bg-white text-black hover:bg-white/90"
              }`}
            >
              Start a Project <ArrowRight size={15} />
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className={`md:hidden ${isScrolled || isOpen ? "text-foreground" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[-1] bg-background transition-all duration-500 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-7 px-8">
          {nav.map(([label, href], index) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className={`text-5xl font-semibold tracking-[-0.065em] transition-all duration-500 ${
                isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isOpen ? `${index * 55}ms` : "0ms" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <Image
              src="/logo/1cg-line.svg"
              alt="1CG"
              width={150}
              height={90}
              className="h-auto w-[108px]"
            />
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">
            Commercial glazing and facade execution from preconstruction through
            fabrication and installation across the Southeast.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-muted">
          <span className="font-medium text-foreground">Offices</span>
          <span>Charlotte HQ</span>
          <span>Atlanta Office</span>
          <span>Charleston Office</span>
        </div>
        <div className="grid gap-3 text-sm text-muted">
          <span className="font-medium text-foreground">Proof Points</span>
          <span>100,000 sq. ft. facility</span>
          <span>72 CSV projects</span>
          <span>Southeast coverage</span>
          <span>Safety and quality focus</span>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
