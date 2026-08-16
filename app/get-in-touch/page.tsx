import Link from "next/link";

import { ContactForm } from "@/components/contact-form";

export default function GetInTouchPage() {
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
              href="/about"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
          </nav>
        </header>

        <section className="flex flex-1 items-center justify-center py-12">
          <ContactForm />
        </section>
      </div>
    </main>
  );
}