import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/property", label: "New analysis" },
  { href: "/compare", label: "Compare" },
];

/** Top navigation shell shared across all pages. */
export function Nav() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          Real Estate Calculator
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
