import Link from "next/link";

import { Button } from "@/components/ui/button";

const focusAreas = ["Real Estate", "Project Finance", "Multi-business", "Luxury"];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-10 sm:px-8">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <span className="text-sm font-medium tracking-tight">Meta Mind Partners</span>
          <nav className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="/get-in-touch"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>
        </header>

        <section className="flex flex-1 flex-col justify-center py-16">
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            Meta Mind Partners
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Real estate · Project Finance · Ventures — we craft bespoke solutions across
            industries, with discretion and excellence.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-12">
            <Button size="lg" render={<Link href="/get-in-touch" />}>
              Get in touch
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}