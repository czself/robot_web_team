import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import NewSeason from "@/components/NewSeason";
import Hero from "@/components/Hero";
import Team from "@/components/Team";
import Competition from "@/components/Competition";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main className="site-main">
      <Hero />
      <NewSeason />
      <section id="about" className={`site-width site-section ${styles.story}`}>
        <div>
          <p className="site-kicker">Our team</p>
          <h2 className="site-title">我们是 YZ CONTROL</h2>
          <p className="site-copy">
            2025 年，一群喜欢动手的同学在豫章师范学院组建了战队。2026 年，我们带着英雄、步兵和哨兵走上 RoboMaster 赛场。新赛季，队员们在一起调试新步兵和重装。
          </p>
          <Link href="/about" prefetch={false} className="site-link">走进战队 <ArrowUpRight size={17} /></Link>
        </div>
        <Image src="/images/gallery/gallery-06.jpg" alt="2026 年 YZ Control 队员和参赛机器人在颁奖现场合影"
          width={1600} height={1067} sizes="(max-width: 800px) 90vw, 46vw" />
      </section>
      <div id="teams" className={styles.results}>
        <Competition />
      </div>
      <Team />
    </main>
  );
}
