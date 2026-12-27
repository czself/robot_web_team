"use client";

import { useState, type ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, RotateCcw } from "lucide-react";
import styles from "./card.module.css";

export default function Pass({ name, url, children }: {
  name: string;
  url: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  return (
    <button
      type="button"
      aria-label={showCode ? "翻回队员牌正面" : "展示名片二维码"}
      aria-pressed={showCode}
      onClick={() => setShowCode(!showCode)}
      className={styles.pass}
    >
      <span className={styles.hanging}>
        <span className={styles.strap} />
        <span className={styles.turn}>
          <span className={styles.front} aria-hidden>{children}</span>
          <span className={styles.back} aria-hidden={!showCode}>
            <strong>{name}</strong>
            <QRCodeSVG
              value={url} level="M" size={280} marginSize={4}
              fgColor="#0a0c10" title={`${name}的个人名片`}
            />
            <span>扫码打开名片</span>
          </span>
        </span>
        <span className={styles.clip} />
      </span>
      <span className={styles.hint}>
        {showCode
          ? <><RotateCcw size={16} />翻回正面</>
          : <><QrCode size={16} />轻触翻面 · 展示二维码</>}
      </span>
    </button>
  );
}
