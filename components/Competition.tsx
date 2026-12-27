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
      <div className="grid gap-7 items-center lg:grid-cols-[42%_1fr] lg:gap-16">
        <Image src="/images/gallery/gallery-08.jpg" width={1600} height={1067}
          sizes="(max-width: 1024px) 90vw, 38vw" className="w-full rounded-md object-cover aspect-[1.6] lg:aspect-[1.4]"
          alt="3v3 比赛中，英雄与步兵机器人正面对抗" />
        <MediaViewer awards items={awards.map((item) => ({
          src: item.certificate, label: item.event.replace(`RoboMaster ${item.year} `, ""), title: item.title,
        }))} />
      </div>
    </section>
  );
}
