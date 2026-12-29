"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import styles from "./media.module.css";

type Photo = { src: string; label: string; title?: string };

export default function MediaViewer({ items, awards = false }: { items: Photo[]; awards?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : items[index];

  function move(by: number) {
    setIndex(i => ((i ?? 0) + items.length + by) % items.length);
  }

  return (
    <>
      <div className={awards ? styles.results : styles.album}>
        {items.map((item, i) => (
          <a
            key={item.src}
            href={item.src}
            aria-label={awards ? `查看${item.label}${item.title}证书` : `查看${item.label}`}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey) return;
              event.preventDefault();
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            {awards ? (
              <>
                <span className={styles.idx}>0{i + 1}</span>
                <p>{item.label}</p>
                <strong data-top={i === 0 || undefined}>{item.title}</strong>
                <ArrowUpRight size={18} />
              </>
            ) : (
              <>
                <Image src={item.src} alt={item.label} fill sizes="(max-width: 720px) 44vw, 22vw" />
                <span className={styles.caption}>{item.label}</span>
              </>
            )}
          </a>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={awards ? "获奖证书" : "战队影像"}
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button type="button" onClick={() => dialog.current?.close()} aria-label="关闭大图"><X /></button>
        {current && <>
          <div className={styles.photo}>
            <Image src={current.src} alt={current.label} fill sizes="96vw" loading="eager" />
          </div>
          <div className={styles.controls}>
            <button type="button" onClick={() => move(-1)} aria-label="上一张"><ChevronLeft /></button>
            <span aria-live="polite">
              {current.label} {current.title} · <em>{(index ?? 0) + 1} / {items.length}</em>
            </span>
            <button type="button" onClick={() => move(1)} aria-label="下一张"><ChevronRight /></button>
          </div>
        </>}
      </dialog>
    </>
  );
}
