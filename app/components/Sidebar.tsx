"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Brand Brain", href: "/brand-brain" },
  { name: "Content Input", href: "/content-input" },
  { name: "Content Lab", href: "/content-lab" },
  { name: "Queue", href: "/queue" },
  { name: "Performance", href: "/performance" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] border-r border-white/10 bg-[#0B0F1A] px-6 py-8">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#37D3C1]">
              MARA
            </p>
            <p className="text-sm text-slate-400">by MINDRA</p>
          </div>
          <span className="rounded-full bg-[#0F1B2D] px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-[#37D3C1]">
            Live
          </span>
        </div>

        <nav className="mt-10 space-y-2">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#0F1B2D] text-white border border-[#1FB8A6]/40 shadow-[0_10px_20px_rgba(0,0,0,0.25)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{item.name}</span>
                {isActive ? (
                  <span className="h-2 w-2 rounded-full bg-[#37D3C1]" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto">
          <div className="rounded-2xl border border-white/10 bg-[#0F1626] p-4">
            <p className="text-sm font-medium">Campaign Pulse</p>
            <p className="mt-1 text-xs text-slate-400">
              3 briefs awaiting creative alignment.
            </p>
            <Link
              href="/content-input"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#B7FF3C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0F1A] shadow-[0_10px_30px_rgba(183,255,60,0.25)] transition hover:bg-[#A3F02E]"
            >
              New Brief
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
