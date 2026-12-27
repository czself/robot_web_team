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
          <span>研发方向示意</span>
        </div>
        <div className={styles.models}>
          {developmentModels.map(model => (
            <Link href={`/robots/${model.id}`} key={model.id} prefetch={false}>
              <Image src={`/images/robots/${model.id}.svg`} alt="" width={680} height={408} />
              <div><h3>{model.name}</h3><p>{model.focus}</p></div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
