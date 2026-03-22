import Link from "next/link";
import { ArrowRight, Coffee } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5">
            <Coffee className="h-4 w-4 text-accent" />
            <span className="text-xs font-medium text-muted">Freshly brewed, daily</span>
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Where Every Sip <br />
            <span className="text-accent">Tells a Story</span>
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-muted">
            Discover handcrafted coffee, fresh meals, and delightful desserts
            made with love. Your neighborhood cafe for every occasion.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
            >
              View Our Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-8 py-3.5 text-sm font-semibold transition-colors hover:bg-card"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative elements */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
    </section>
  );
}
