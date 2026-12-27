"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import styles from "./key.module.css";

export default function Share() {
  const [notice, setNotice] = useState("");
  async function share() {
    const url = new URL("/key", window.location.origin).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "YZ CONTROL · 队徽钥匙扣", url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNotice("已复制专页链接");
    } catch {
      setNotice(url);
    }
    setTimeout(() => setNotice(""), 3200);
  }
  return (
    <div className={styles.share}>
      <button type="button" onClick={share} aria-label="分享钥匙扣专页"><Share2 size={19} /></button>
      {notice && <span role="status">{notice}</span>}
    </div>
  );
}
