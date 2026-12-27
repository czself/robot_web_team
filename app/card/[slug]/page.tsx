import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Braces, CircuitBoard, Cog, Radio, ScanLine, UserRoundPlus } from "lucide-react";
import { notFound } from "next/navigation";
import { cardSlugs, findCard } from "@/data/member-cards";
import ShareLink from "@/components/ShareLink";
import letters from "@/app/key/letters.json";
import PrintedBoard from "../PrintedBoard";
import Pass from "../Pass";
import styles from "../card.module.css";

export const dynamicParams = false;
export const generateStaticParams = cardSlugs;
export const viewport: Viewport = { themeColor: "#0a0c0f" };
type Props = { params: Promise<{ slug: string }> };

const fields = {
  机械: { color: "#ff9151", icon: Cog, en: "MECHANICAL" },
  软件: { color: "#a59bff", icon: Braces, en: "SOFTWARE" },
  硬件: { color: "#b5e972", icon: CircuitBoard, en: "HARDWARE" },
  算法: { color: "#4ce7d4", icon: ScanLine, en: "ALGORITHM" },
  运营: { color: "#ff839a", icon: Radio, en: "OPERATIONS" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = findCard((await params).slug);
  if (!member) notFound();
  const { name, focus, url } = member;
  const title = `${name} · YZ CONTROL 队员名片`;
  const description = `豫章师范学院 RoboMaster 战队 · ${focus}方向 · RMUL 2027`;
  const images = ["/images/gallery/gallery-10.jpg"];
  return {
    title: { absolute: title }, description, alternates: { canonical: url },
    robots: { index: false, follow: false },
    icons: { icon: "/key/crest.svg" },
    openGraph: { title, description, url, images, locale: "zh_CN" },
    twitter: { card: "summary", title, description, images },
  };
}

export default async function MemberCard({ params }: Props) {
  const member = findCard((await params).slug);
  if (!member) notFound();
  const { name, slug, pinyin, url, focus } = member;
  const { color, icon: Icon, en } = fields[focus];

  return (
    <main className={styles.page} style={{ "--accent": color } as CSSProperties}>
      <header className={styles.bar}>
        <svg viewBox="0 0 44 3.4" role="img" aria-label="YZ CONTROL">
          <path d={letters.yz} fill="var(--accent)" />
          <path d={letters.control} fill="#fff" fillRule="evenodd" />
        </svg>
        <Link href="/" prefetch={false}>战队官网 <ArrowUpRight size={16} /></Link>
      </header>

      <div className={styles.main}>
        <div className={styles.stage}>
          <div aria-hidden className={styles.light} />
          <Pass name={name} url={url}>
            <PrintedBoard slug={slug} />
          </Pass>
        </div>
        <section className={styles.info} aria-labelledby="member">
          <div className={styles.season}>RMUL 2027 <span>/</span> MEMBER CARD</div>
          <h1 id="member">{name}</h1>
          <p className={styles.pinyin} lang="en">{pinyin}</p>
          <div className={styles.focus}>
            <Icon size={19} strokeWidth={1.8} />
            {focus}方向 <span aria-hidden>{en}</span>
          </div>
          <p className={styles.school}>豫章师范学院 · RoboMaster 战队</p>
          <div className={styles.actions}>
            <a className={styles.save} href={`/card/${slug}/contact.vcf`} download={`${name}.vcf`}>
              <UserRoundPlus size={20} strokeWidth={1.8} />存入通讯录
            </a>
            <ShareLink className={styles.share} title={`${name} · YZ CONTROL`} href={url} label="分享名片" />
          </div>
        </section>
      </div>
      <footer className={styles.foot}>
        <Link href="/key#robots" prefetch={false}>赛场机器人 <ArrowUpRight size={15} /></Link>
        <span aria-hidden />
        <Link href="/recruit" prefetch={false}>加入战队 <ArrowUpRight size={15} /></Link>
      </footer>
    </main>
  );
}
