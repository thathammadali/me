"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CopyEmail from "./CopyEmail";
import { ScrollProgressBar } from "./motion/MotionShell";
import PakistanClock from "./PakistanClock";

const PRIMARY_LINKS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Now", href: "/now" },
  { label: "Calendar", href: "/calendar" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Nav({ name, email }: { name: string; email?: string | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-hair bg-sweep/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 md:px-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link href="/" className="font-display text-lg font-semibold tracking-tight text-ink">
            {name}
          </Link>
          <PakistanClock />
          {email ? <CopyEmail email={email} className="hidden border-l border-hair pl-4 lg:inline" /> : null}
        </div>

        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {PRIMARY_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="relative py-1">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={active ? "font-medium text-ink" : "text-graphite hover:text-ink"}
                  >
                    {item.label}
                  </Link>
                  {active ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-signal"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
