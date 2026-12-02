import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-page px-6 text-center">
      <h1 className="text-lg font-bold text-ink">Page not found</h1>
      <p className="text-sm text-muted">The page you were looking for does not exist.</p>
      <Link
        href="/"
        className="rounded-full bg-green px-5 py-2 text-sm font-semibold text-white"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
