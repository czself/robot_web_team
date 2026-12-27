"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
type ShareProps = {
  className: string;
  title: string;
  href: string;
  label: string;
  iconOnly?: boolean;
};

export default function ShareLink({ className, title, href, label, iconOnly }: ShareProps) {
  const [notice, setNotice] = useState("");
  async function share() {
    const url = new URL(href, window.location.origin).href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNotice("链接已复制");
    } catch {
      setNotice(url);
    }
    setTimeout(() => setNotice(""), 3200);
  }
  return (
    <div className={className}>
      <button type="button" onClick={share} aria-label={label}>
        <Share2 size={19} />{!iconOnly && label}
      </button>
      {notice && <span role="status">{notice}</span>}
    </div>
  );
}
