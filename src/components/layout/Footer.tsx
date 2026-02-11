import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-aideo-border bg-aideo-card py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p className="text-sm text-aideo-muted">© Aidéo — Orientation aux aides et droits sociaux</p>
        <nav className="flex gap-6 text-sm">
          <Link href="/mentions-legales" className="text-aideo-muted hover:text-aideo-primary">
            Mentions légales
          </Link>
          <Link href="/tarifs" className="text-aideo-muted hover:text-aideo-primary">
            Tarifs
          </Link>
        </nav>
      </div>
    </footer>
  );
}
