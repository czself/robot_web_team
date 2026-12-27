"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { robots } from "@/data/robots";
import styles from "./robots.module.css";

export default function Robots({ initial = "", detailed = false }: { initial?: string; detailed?: boolean }) {
  const [index, setIndex] = useState(() => Math.max(0, robots.findIndex(r => r.id === initial)));
  const [angle, setAngle] = useState(0);
  const bot = robots[index];
  const views = bot.images;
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
              <button key={item.id} type="button" aria-pressed={i === index}
                onClick={() => { setIndex(i); setAngle(0); }}>
                {item.nameCn.slice(0, 2)}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.robot}>
          <div className={styles.photos}>
            <span className={styles.ghost} aria-hidden>{bot.name}</span>
            <Image
              key={views[angle]} src={views[angle]} alt={`2026 ${bot.nameCn}实拍，视角 ${angle + 1}`}
              width={600} height={600} sizes="(max-width: 760px) 90vw, 460px" draggable={false}
            />
            <div className={styles.arrows}>
              <button type="button" onClick={() => setAngle((angle + views.length - 1) % views.length)} aria-label="上一视角">
                <ArrowLeft size={19} />
              </button>
              <span aria-live="polite">0{angle + 1} <span>/ 0{views.length}</span></span>
              <button type="button" onClick={() => setAngle((angle + 1) % views.length)} aria-label="下一视角">
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
          <div className={styles.description} aria-live="polite">
            <span>{bot.name.toUpperCase()}</span>
            <h3>{bot.nameCn}</h3>
            <p>{bot.description}</p>
            <dl>
              {(detailed ? bot.specs : bot.specs.slice(0, 3)).map((spec) => (
                <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
              ))}
            </dl>
            {detailed && <p className={styles.tags}>{bot.tags.join(" · ")}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
