import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { developmentModels } from "@/data/season";
import styles from "./model.module.css";

type Props = { params: Promise<{ model: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => developmentModels.map(({ id }) => ({ model: id }));

async function getModel({ params }: Props) {
  const { model } = await params;
  return developmentModels.find(item => item.id === model) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const model = await getModel(props);
  const title = `2027 赛季 · ${model.name}`;
  const url = `/robots/${model.id}`;
  return {
    title, description: model.intro, alternates: { canonical: url },
    openGraph: { title, url, description: model.intro },
    twitter: { card: "summary", title, description: model.intro },
  };
}

export default async function ModelPage(props: Props) {
  const model = await getModel(props);
  const other = developmentModels.find(item => item.id !== model.id)!;
  return (
    <main className="site-main">
      <div className={`site-width ${styles.page}`}>
        <nav className={styles.nav}>
          <Link className="site-link" href="/#season" prefetch={false}><ArrowLeft size={16} />赛季新车</Link>
          <Link className="site-link" href={`/robots/${other.id}`} prefetch={false}>{other.name}<ArrowRight size={16} /></Link>
        </nav>
        <section className={styles.machine}>
          <div>
            <p className="site-kicker">2027 / {model.english}</p>
            <h1 className="site-title">{model.name}</h1>
            <p className={styles.focusBadge}>{model.focus}</p>
            <p className="site-copy">{model.intro}</p>
          </div>
          <figure>
            <span className={styles.blueprintTag}>SCHEMATIC // 2027 R&amp;D</span>
            <Image src={`/images/robots/${model.id}.svg`} alt={model.focus} width={680} height={408} loading="eager" />
            <figcaption>研发方向示意 · {model.focus}</figcaption>
          </figure>
        </section>
        <section className={styles.systems} aria-label="研发方向">
          {model.systems.map(([name, text], i) => (
            <article key={name}>
              <span className={styles.stepNum}>0{i + 1}</span>
              <h2>{name}</h2>
              <p className="site-copy">{text}</p>
            </article>
          ))}
        </section>
        <div className="site-actions">
          <Link className="site-action" href="/recruit" prefetch={false}>加入战队 <ArrowUpRight size={18} /></Link>
          <Link className="site-action secondary" href="/about#robots" prefetch={false}>2026 实拍 <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </main>
  );
}
