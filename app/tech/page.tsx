import Link from "next/link";
import { ArrowDown, ArrowUpRight, CircuitBoard, Cog } from "lucide-react";
import TechStarMap from "@/components/TechStarMap";
import TrainingPath from "@/components/TrainingPath";
import { applyLink, teamGroups } from "@/data/members";
import styles from "./tech.module.css";

export const metadata = {
  title: "技术星图",
  description: "探索机械设计与电控研发，查看两个方向的技术模块和四阶段训练计划。",
};

export default async function TechPage({ searchParams }: {
  searchParams: Promise<{ group?: string | string[] }>;
}) {
  const { group } = await searchParams;
  const selected = teamGroups.find(item => item.id === group) ?? teamGroups[0];
  return (
    <main className="site-main">
      <section id="tech" className={`site-section site-width ${styles.tech}`}>
        <div>
          <p className="site-kicker">Engineering</p>
          <h1 className="site-title">技术星图</h1>
          <nav aria-label="技术方向">
            {teamGroups.map(item => (
              <Link key={item.id} href={`/tech?group=${item.id}#tech`} prefetch={false}
                aria-current={item === selected ? "page" : undefined}>
                {item.id === "mechanical" ? <Cog size={19} /> : <CircuitBoard size={19} />}{item.name}
              </Link>
            ))}
          </nav>
          <p className="site-copy">{selected.description}</p>
          <div className="site-actions">
            <Link href={applyLink(selected.id)} className="site-action" prefetch={false}>报名{selected.name} <ArrowUpRight size={16} /></Link>
            <a className="site-action secondary" href="#training">培养路线 <ArrowDown size={16} /></a>
          </div>
        </div>
        <TechStarMap group={selected.id} />
      </section>
      <TrainingPath group={selected.id} />
    </main>
  );
}
