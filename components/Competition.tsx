import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { awards } from "@/data/awards";
import MediaViewer from "./MediaViewer";

export default function Competition() {
  return (
    <section className="site-section site-width" id="competition">
      <div className="site-section-head">
        <div>
          <p className="site-kicker">RoboMaster / 2026</p>
          <h2 className="site-title">赛季战绩</h2>
        </div>
        <Link className="site-link" href="/teams" prefetch={false}>联盟赛参赛名单 <ArrowUpRight size={17} /></Link>
      </div>
      <div className="grid gap-8 items-center lg:grid-cols-[43%_1fr] lg:gap-14">
        <div className="site-photo aspect-[1.52] lg:aspect-[1.38]">
          <Image
            src="/images/gallery/gallery-08.jpg"
            width={1600}
            height={1067}
            sizes="(max-width: 1024px) 90vw, 38vw"
            alt="3v3 比赛中，英雄与步兵机器人正面对抗"
          />
          <span className="site-photo-tag">2026 · 3v3 赛场对抗</span>
        </div>
        <MediaViewer
          awards
          items={awards.map((item) => ({
            src: item.certificate,
            label: item.event.replace(`RoboMaster ${item.year} `, ""),
            title: item.title,
          }))}
        />
      </div>
    </section>
  );
}
