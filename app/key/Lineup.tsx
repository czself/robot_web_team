"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { robots } from "@/data/robots";
import styles from "./key.module.css";

const stories: Record<string, string> = {
  hero: "在 3v3 赛场上，英雄负责远距离打击。双轴云台稳定瞄准，42 毫米大弹丸是它的标志。",
  infantry: "四个全向轮让步兵可以横移、急转。即使底盘在高速旋转，云台也要稳稳跟住目标。",
  sentry: "哨兵靠传感器观察赛场，自己规划路线、识别目标，在无人遥控时守住基地。",
};

export default function Lineup() {
  const [index, setIndex] = useState(0);
  const [angle, setAngle] = useState(0);
  const bot = robots[index];
  const views = bot.images ?? [];
  return (
    <section className={styles.lineup} id="robots" aria-labelledby="lineup-title">
      <div className={styles.wrap}>
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>ROBOMASTER / 3V3</p>
            <h2 id="lineup-title">赛场阵容</h2>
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
              key={views[angle]} src={views[angle]} alt={`${bot.nameCn}实拍，视角 ${angle + 1}`}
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
            <p>{stories[bot.id] ?? bot.description}</p>
            <dl>
              {bot.specs.slice(0, 3).map((spec) => (
                <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
