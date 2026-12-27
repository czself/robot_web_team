"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, UserRound, X } from "lucide-react";
import Brand from "./Brand";

const links = [
  ["/", "首页"],
  ["/about", "战队介绍"],
  ["/tech", "技术星图"],
  ["/simulator", "3v3 模拟器"],
  ["/wall", "留言墙"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="site-width header-inner" onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <Link href="/" aria-label="YZ Control 首页" prefetch={false}><Brand /></Link>
        <Link className="header-join" href="/recruit" prefetch={false}>
          加入我们 <ArrowUpRight size={17} />
        </Link>
        <button
          className="menu-toggle"
          ref={toggle}
          type="button"
          aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
          aria-controls="site-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-links" aria-label="主导航" data-open={open}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link href="/portal" className="member-link" prefetch={false}
            aria-current={pathname.startsWith("/portal") || pathname === "/login" ? "page" : undefined}>
            <UserRound size={17} />队员空间
          </Link>
        </nav>
      </div>
    </header>
  );
}
