import Link from "next/link";
import { Suspense } from "react";

import { SubmissionList } from "./submission-list";
import { SubmissionListSkeleton } from "./submission-list-skeleton";

export const dynamic = "force-dynamic";

export default function DataPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-10 sm:px-8">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <span className="text-sm font-medium tracking-tight">Meta Mind Partners</span>
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back
          </Link>
        </header>

        <section className="flex-1 py-12">
          <h1 className="text-3xl font-semibold tracking-tight">Submissions</h1>

          <Suspense fallback={<SubmissionListSkeleton />}>
            <SubmissionList />
          </Suspense>
        </section>
      </div>
    </main>
  );
}