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
            <article key={group.id} className={styles.card}>
              <div className={styles.head}>
                <span className={styles.iconBox}><Icon size={24} /></span>
                <div>
                  <h3>{group.name}</h3>
                  <span>{group.nameEn}</span>
                </div>
              </div>
              <p className="site-copy">{group.description}</p>
              <ul className={styles.skills} aria-label={`${group.name}常用技术与工具`}>
                {group.skills.map((skill) => (
                  <li key={skill} className="site-pill">{skill}</li>
                ))}
              </ul>
              <Link href={applyLink(group.id)} prefetch={false} className={`site-link ${styles.cta}`}>
                报名{group.name} <ArrowUpRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
      {!detailed && (
        <div className={styles.apply}>
          <div>
            <strong>零基础也能报名</strong>
            <p>
              想先了解训练节奏和考核任务？<Link href="/recruit#contact" prefetch={false}>查看招新 QQ 群</Link>
            </p>
          </div>
          <Link href="/recruit" className="site-action" prefetch={false}>填写报名表 <ArrowUpRight size={18} /></Link>
        </div>
      )}
    </section>
  );
}
