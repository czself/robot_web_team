"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { robots } from "@/data/robots";
import styles from "./robots.module.css";

export default function Robots({ initial = "", detailed = false }: { initial?: string; detailed?: boolean }) {
  const [index, setIndex] = useState(() => Math.max(0, robots.findIndex(r => r.id === initial)));
  const [angle, setAngle] = useState(0);
  const startX = useRef<number | null>(null);
  const bot = robots[index];
  const views = bot.images;

  function stepAngle(dir: number) {
    setAngle((a) => (a + views.length + dir) % views.length);
  }

  return (
    <section className={`site-section ${styles.lineup}`} id="robots" aria-labelledby="lineup-title">
      <div className="site-width">
        <div className="site-section-head">
          <div>
            <p className="site-kicker">ROBOMASTER / 3V3</p>
            <h2 className="site-title" id="lineup-title">2026 赛季实拍</h2>
          </div>
          <div className={styles.choices} role="group" aria-label="选择机器人">
            {robots.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => { setIndex(i); setAngle(0); }}
              >
                {item.nameCn.slice(0, 2)}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.robot}>
          <div
            className={styles.photos}
            onPointerDown={(e) => {
              if (e.isPrimary && e.button === 0 && !(e.target as Element).closest("button")) {
                startX.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => { startX.current = null; }}
            onPointerUp={(e) => {
              if (!e.isPrimary || startX.current === null) return;
              const dx = e.clientX - startX.current;
              if (Math.abs(dx) > 36) stepAngle(dx < 0 ? 1 : -1);
              startX.current = null;
            }}
          >
            <span className={styles.stageTag}>VIEW 0{angle + 1} / 0{views.length}</span>
            <span className={styles.ghost} aria-hidden>{bot.name}</span>
            <Image
              key={views[angle]}
              src={views[angle]}
              alt={`2026 ${bot.nameCn}实拍，视角 ${angle + 1}`}
              width={600}
              height={600}
              sizes="(max-width: 760px) 90vw, 460px"
              draggable={false}
            />
            <div className={styles.arrows}>
              <button type="button" onClick={() => stepAngle(-1)} aria-label="上一视角">
                <ArrowLeft size={18} />
              </button>
              <div className={styles.dots} role="tablist" aria-label="切换视角">
                {views.map((view, i) => (
                  <button
                    key={view}
                    type="button"
                    role="tab"
                    aria-selected={i === angle}
                    aria-label={`视角 ${i + 1}`}
                    onClick={() => setAngle(i)}
                  />
                ))}
              </div>
              <button type="button" onClick={() => stepAngle(1)} aria-label="下一视角">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <div className={styles.description} aria-live="polite">
            <span className={styles.code}>{bot.name.toUpperCase()}</span>
            <h3>{bot.nameCn}</h3>
            <p>{bot.description}</p>
            <dl>
              {(detailed ? bot.specs : bot.specs.slice(0, 3)).map((spec) => (
                <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
              ))}
            </dl>
            {detailed && (
              <ul className={styles.tags} aria-label="关键技术栈">
                {bot.tags.map((tag) => (
                  <li key={tag} className="site-pill">{tag}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
