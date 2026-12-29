import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Team from "@/components/Team";
import NewSeason from "@/components/NewSeason";
import Robots from "@/components/Robots";
import Competition from "@/components/Competition";
import Gallery from "@/components/Gallery";
import { robots } from "@/data/robots";
import { timeline } from "@/data/awards";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "战队介绍",
  description: "走进豫章师范学院 YZ Control 战队，查看参赛机器人的实拍与参数、研发分工、获奖证书和比赛影像。",
};

const steps = [
  ["创意", "#about"], ["建模", "/tech?group=mechanical#tech"],
  ["电路", "/tech?group=electrical#tech"], ["焊接", "#team"],
  ["编码", "/tech?group=electrical#tech"], ["调参", "/tech?group=electrical#training"],
  ["上场", "#competition"],
];

export default async function AboutPage({ searchParams }: {
  searchParams: Promise<{ robot?: string | string[] }>;
}) {
  const { robot } = await searchParams;
  const initial = robots.find(item => item.id === robot)?.id;
  return (
    <main className="site-main">
      <section id="about" className={`site-section site-width ${styles.intro}`}>
        <div>
          <p className="site-kicker">About the team</p>
          <h1 className="site-title">走进 YZ CONTROL</h1>
          <p className="site-copy">在豫章师范学院，我们从设计底盘、装配云台做起，一起调试运动控制与视觉识别，再让机器人在赛场上协同作战。</p>
          <dl className={styles.timeline}>
            {timeline.map(item => (
              <div key={item.year}>
                <dt>{item.year}</dt>
                <dd>{item.events.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`site-photo ${styles.heroPhoto}`}>
          <Image
            src="/images/gallery/gallery-10.jpg"
            alt="豫章师范学院 YZ Control 赛后合影"
            width={1600}
            height={1067}
            sizes="(max-width: 850px) 90vw, 46vw"
            loading="eager"
          />
          <span className="site-photo-tag">2026 · 国赛大合影</span>
        </div>
      </section>
      <div className={styles.dirWrap}>
        <nav aria-label="战队介绍目录" className={`site-width ${styles.directory}`}>
          <a href="#season">2027 新车</a>
          <a href="#robots">2026 实拍</a>
          <a href="#team">技术方向</a>
          <a href="#competition">赛季战绩</a>
          <a href="#gallery">战队相册</a>
        </nav>
      </div>
      <NewSeason />
      <Robots detailed key={initial} initial={initial} />
      <Team detailed />
      <section className={`site-width ${styles.steps}`}>
        <div className={styles.stepsHead}>
          <p className="site-kicker">Workflow</p>
          <h2>从创意到赛场</h2>
        </div>
        <ol>
          {steps.map(([label, href], idx) => (
            <li key={label}>
              <Link href={href} prefetch={false}>
                <span>0{idx + 1}</span>
                <strong>{label}</strong>
                <ArrowUpRight size={15} />
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <div className={styles.awards}><Competition /></div>
      <Gallery />
    </main>
  );
}
