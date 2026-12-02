"use client";

export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-page px-6 text-center">
      <h1 className="text-lg font-bold text-ink">Something went wrong</h1>
      <p className="max-w-md text-sm text-muted">
        {error instanceof Error ? error.message : "The page could not be loaded."}
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-green px-5 py-2 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
