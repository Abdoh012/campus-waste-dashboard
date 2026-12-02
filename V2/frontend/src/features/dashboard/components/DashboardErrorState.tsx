import { ApiError } from "@/services/api";

export function DashboardErrorState({
  error,
  onRetry,
}: {
  error: unknown;
  onRetry: () => void;
}) {
  const isStudentMissing = error instanceof ApiError && error.status === 404;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-page px-6 text-center">
      <h1 className="text-lg font-bold text-ink">
        {isStudentMissing ? "Student not found" : "Could not load the dashboard"}
      </h1>
      <p className="max-w-md text-sm text-muted">
        {error instanceof Error ? error.message : "Unexpected error."}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-full bg-green px-5 py-2 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
