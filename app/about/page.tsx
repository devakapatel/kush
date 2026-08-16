import Link from "next/link";

export const metadata = {
  title: "About — Meta Mind Partners",
  description: "About Meta Mind Partners — real estate, project finance and ventures.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-10 sm:px-8">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <span className="text-sm font-medium tracking-tight">Meta Mind Partners</span>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Back
            </Link>
            <Link
              href="/get-in-touch"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>
        </header>

        <section className="flex-1 py-12">
          <h1 className="text-3xl font-semibold tracking-tight">About</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Meta Mind Partners works across real estate, project finance and ventures — crafting
            bespoke solutions with discretion and excellence.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            This is a placeholder page. Add your company story, team, and values here.
          </p>
        </section>
      </div>
    </main>
  );
}