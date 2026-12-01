import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm text-muted-foreground">
        <span>
          © 2026 {site.name}. B2B lead generation and data entry, Bangladesh.
        </span>
        <Link href="#top" className="text-foreground hover:underline">
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}