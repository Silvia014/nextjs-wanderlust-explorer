import { Suspense } from "react";
import ExperiencesContent from "./ExperiencesContent";

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<ExplorerFallback />}>
      <ExperiencesContent />
    </Suspense>
  );
}

function ExplorerFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
        Loading experiences…
      </p>
    </div>
  );
}
