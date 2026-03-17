import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-muted">
          © {new Date().getFullYear()} Source Archive. Curated vintage, thoughtfully sourced.
        </p>
        <p className="flex items-center gap-2">
          <span className="sr-only">Instagram</span>
          <span className="text-ink/70">IG:</span>
          <Link
            href="https://www.instagram.com/thesource.archive/"
            className="text-ink underline-offset-4 hover:underline"
          >
            @thesource.archive
          </Link>
        </p>
      </div>
    </footer>
  );
}
