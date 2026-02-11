import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-aideo-primary/20 bg-aideo-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg py-2 pr-3 transition-colors hover:bg-aideo-primary/5"
        >
          <span
            aria-hidden
            className="h-8 w-1 rounded-full bg-aideo-primary"
          />
          <span className="font-sans text-2xl font-bold tracking-tight text-aideo-primary">
            Aidéo
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/tarifs"
            className="text-sm font-semibold text-gray-600 hover:text-aideo-primary"
          >
            Tarifs
          </Link>
          <Link href="/faire-le-point">
            <Button size="lg">Faire le point gratuitement</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
