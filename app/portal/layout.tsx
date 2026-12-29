import type { ReactNode } from "react";
import type { Metadata } from "next";
import { KeyRound, Users } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";
import PortalNav, { type PortalNavItem } from "@/components/PortalNav";
import { requireUser } from "@/lib/session";

const navItems: PortalNavItem[] = [
  { href: "/portal", label: "总览", icon: "portal" },
  { href: "/portal/docs", label: "资料库", icon: "docs" },
];

export const metadata: Metadata = {
  title: "队员空间",
  robots: { index: false, follow: false },
};

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const visibleNavItems: PortalNavItem[] = user.mustChangePassword
    ? navItems.slice(0, 1)
    : user.role === "admin"
      ? [...navItems, { href: "/portal/admin", label: "后台", icon: "admin" }]
      : navItems;

  return (
    <div className="min-h-screen bg-rm-dark pt-[var(--nav-height)]">
      <div className="border-b border-[#d7c4ff]/15 bg-[#140f24]/90 px-4 py-4 backdrop-blur md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-rm-brand">
              Member Portal
            </p>
            <h1 className="mt-1 text-xl font-black text-white md:text-2xl">
              YZ Control 队员空间
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PortalNav items={visibleNavItems} />
            <LogoutButton />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/75 px-5 py-4 shadow-[0_12px_32px_rgba(5,3,14,0.3)] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rm-brand/30 bg-gradient-to-br from-violet-700 to-purple-500 text-sm font-black text-white shadow-inner">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="font-bold text-white">{user.name}</div>
              <div className="text-xs text-rm-gray">
                {user.group} · {user.role === "admin" ? "管理员" : "队员"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-rm-gray">
            {user.mustChangePassword && (
              <span className="inline-flex items-center gap-2 rounded-full border border-rm-highlight/35 bg-rm-highlight/10 px-3 py-1.5 font-semibold text-rm-highlight">
                <KeyRound className="h-3.5 w-3.5" />
                请先修改初始密码
              </span>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d7c4ff]/15 bg-rm-dark/60 px-3 py-1.5 font-mono text-xs text-[#dfd5f2]">
              <Users className="h-3.5 w-3.5 text-rm-brand" />
              {user.username}
            </span>
          </div>
        </div>

        {children}
      </main>
    </div>
  );
}
