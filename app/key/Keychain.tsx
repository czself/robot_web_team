"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Rotate3D } from "lucide-react";
import type { mount } from "./viewer";
import styles from "./key.module.css";

export default function Keychain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof mount> | null>(null);
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  const back = useRef(false);
  const [reverse, setReverse] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const surface = canvas.current!;
    if (!window.WebGL2RenderingContext) return;
    let active = true;
    const lost = () => {
      viewer.current?.dispose();
      viewer.current = null;
      setReady(false);
    };
    surface.addEventListener("webglcontextlost", lost);
    import("./viewer").then(({ mount }) => {
      if (!active) return;
      viewer.current = mount(surface, back.current);
      setReady(true);
    }).catch(() => {
      // The two rendered views remain usable on browsers without GPU support.
    });
    return () => {
      active = false;
      surface.removeEventListener("webglcontextlost", lost);
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, []);

  function turn(flip: boolean) {
    back.current = viewer.current?.turn(flip) ?? !back.current;
    setReverse(back.current);
  }

  return (
    <button
      type="button"
      className={styles.object}
      aria-label={reverse ? "翻到钥匙扣正面" : "翻到钥匙扣背面"}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        start.current = e.clientX;
        dragged.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!e.isPrimary || start.current === null || !viewer.current) return;
        const dx = e.clientX - start.current;
        if (Math.abs(dx) > 5) dragged.current = true;
        if (dragged.current) viewer.current.drag(dx);
      }}
      onLostPointerCapture={(e) => {
        if (!e.isPrimary) return;
        if (dragged.current) turn(false);
        start.current = null;
      }}
      onClick={(e) => {
        if (!dragged.current || e.detail === 0) turn(true);
      }}
    >
      <Image
        src={reverse ? "/key/back.webp" : "/key/front.webp"} alt="" unoptimized
        width={1200} height={1200} preload draggable={false} className={styles.poster}
        style={{ opacity: ready ? 0 : 1 }}
      />
      <canvas ref={canvas} aria-hidden="true" style={{ opacity: ready ? 1 : 0 }} />
      <span className={styles.gesture}>
        <Rotate3D size={17} />{ready ? "拖动旋转 · 轻触翻面" : "轻触翻面"}
      </span>
    </button>
  );
}
