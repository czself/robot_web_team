"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, FolderKanban, Shield } from "lucide-react";

const iconMap = {
  portal: FolderKanban,
  docs: BookOpen,
  admin: Shield,
} as const;

export type PortalNavItem = {
  href: string;
  label: string;
  icon: keyof typeof iconMap;
};

export default function PortalNav({ items }: { items: PortalNavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="队员空间导航" className="flex flex-wrap items-center gap-2">
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        const active =
          item.href === "/portal"
            ? pathname === "/portal"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-9 items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-bold transition-all ${
              active
                ? "border-rm-highlight/50 bg-rm-highlight text-[#100c1d] shadow-[0_4px_14px_rgba(255,228,84,0.2)]"
                : "border-[#d7c4ff]/15 bg-[#1b152f]/70 text-rm-gray hover:border-rm-brand/40 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
