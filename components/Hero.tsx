"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { robots } from "@/data/robots";
import letters from "@/app/key/letters.json";
import styles from "./hero.module.css";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const robot = robots[index];

  function step(direction: number) {
    setIndex((i) => (i + robots.length + direction) % robots.length);
  }

  return (
    <section
      className={styles.hero}
      id="robots"
      aria-label="YZ CONTROL 战队和机器人"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className={`site-width ${styles.layout}`}>
        <div className={styles.title}>
          <p className="site-kicker">RoboMaster Team <span> / </span> Est. 2025</p>
          <h1>
            <span className="sr-only">YZ CONTROL</span>
            <svg viewBox="0 0 9.91 3.4" preserveAspectRatio="none" aria-hidden>
              <path fill="var(--brand)" d={letters.yz} />
            </svg>
            <svg viewBox="9.8 0 34.2 3.4" preserveAspectRatio="none" aria-hidden>
              <path fill="currentColor" fillRule="evenodd" d={letters.control} />
            </svg>
          </h1>
          <p className={styles.school}>豫章师范学院机甲大师战队</p>
        </div>
        <div
          className={styles.visual}
          data-model={robot.id}
          onPointerDown={(e) => {
            if (e.isPrimary && e.button === 0) {
              startX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => { startX.current = null; }}
          onPointerUp={(e) => {
            if (!e.isPrimary || startX.current === null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 36) step(dx < 0 ? 1 : -1);
            startX.current = null;
          }}
        >
          <div className={styles.light} aria-hidden />
          <svg className={styles.streaks} viewBox="0 0 700 600" aria-hidden>
            <defs>
              <linearGradient id="stripe" x1="0" x2=".2" y1="0" y2=".96">
                <stop stopColor="#d4b7ff" /><stop offset=".45" stopColor="#9054f1" />
                <stop offset="1" stopColor="#622ab9" stopOpacity="0" />
              </linearGradient>
              <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
                <rect width="1.2" height="5" fill="#c4a6ff" />
              </pattern>
            </defs>
            <path fill="url(#hatch)" d="M348 48h34L17 550h-34zM634 48h20L289 550h-20z" />
            <path fill="url(#stripe)" d="M405 48h156L196 550H40zM575 48h43L253 550h-43z" />
          </svg>
          <div className={styles.floor} aria-hidden />
          <Image
            key={robot.id}
            src={robot.images[0]}
            alt={`YZ Control 2026 赛季${robot.nameCn}实拍`}
            width={1000}
            height={1000}
            sizes="(max-width: 800px) 96vw, (max-width: 1500px) 51vw, 760px"
            loading="eager"
            fetchPriority="high"
            draggable={false}
          />
        </div>
        <div className={styles.actions}>
          <Link href="/recruit" className="site-action" prefetch={false}>立即报名 <ArrowUpRight size={19} /></Link>
          <a href="#season" className="site-action secondary">2027 新车 <ArrowDown size={17} /></a>
        </div>
        <div className={styles.picker}>
          <div className={styles.caption} aria-live="polite" aria-atomic="true">
            <span>2026 实拍</span>
            <Link href={`/about?robot=${robot.id}#robots`} prefetch={false}>
              {robot.nameCn} <em>{robot.name}</em> <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className={styles.dots} role="tablist" aria-label="切换展示机型">
            {robots.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`查看${item.nameCn}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <div className={styles.navButtons}>
            <button type="button" aria-label="上一台机器人" onClick={() => step(-1)}><ChevronLeft size={19} /></button>
            <button type="button" aria-label="下一台机器人" onClick={() => step(1)}><ChevronRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
