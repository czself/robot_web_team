import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { developmentModels } from "@/data/season";
import styles from "./season.module.css";

export default function NewSeason() {
  return (
    <section className={styles.season} id="season" aria-label="2027 赛季新车">
      <div className="site-width">
        <div className={styles.heading}>
          <h2 className="site-kicker">2027 赛季新车</h2>
          <span>研发方向示意 · 点击查看方案详情</span>
        </div>
        <div className={styles.models}>
          {developmentModels.map((model, idx) => (
            <Link href={`/robots/${model.id}`} key={model.id} prefetch={false} className={styles.card}>
              <div className={styles.art}>
                <Image src={`/images/robots/${model.id}.svg`} alt="" width={680} height={408} />
              </div>
              <div className={styles.info}>
                <span className={styles.tag}>0{idx + 1} · {model.english.toUpperCase()}</span>
                <h3>{model.name}</h3>
                <p>{model.focus}</p>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
