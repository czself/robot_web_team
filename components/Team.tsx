import Link from "next/link";
import { ArrowUpRight, Cog, CircuitBoard } from "lucide-react";
import { applyLink, teamGroups } from "@/data/members";
import styles from "./team.module.css";

export default function Team({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="site-section site-width" id={detailed ? "team" : "join"}>
      <div className="site-section-head">
        <div>
          <p className="site-kicker">{detailed ? "Engineering" : "Recruitment"}</p>
          <h2 className="site-title">{detailed ? "两大技术方向" : "下一台，一起造。"}</h2>
        </div>
        <Link className="site-link" href="/tech#training" prefetch={false}>查看培养路线 <ArrowUpRight size={17} /></Link>
      </div>
      <div className={styles.groups}>
        {teamGroups.map((group) => {
          const Icon = group.id === "mechanical" ? Cog : CircuitBoard;
          return (
            <article key={group.id}>
              <div><Icon size={28} /><h3>{group.name}</h3><span>{group.nameEn}</span></div>
              <p className="site-copy">{group.description}</p>
              {detailed && <details id={`team-skills-${group.id}`}>
                <summary>常用技术与工具</summary>
                <p>{group.skills.join(" · ")}</p>
              </details>}
              <Link href={applyLink(group.id)} prefetch={false} className="site-link">
                报名{group.name}<ArrowUpRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
      {!detailed && <div className={styles.apply}>
        <p>零基础也能报名。想先了解训练安排？<a href="/recruit#contact">查看招新 QQ 群</a></p>
        <Link href="/recruit" className="site-action" prefetch={false}>填写报名表 <ArrowUpRight size={18} /></Link>
      </div>}
    </section>
  );
}
