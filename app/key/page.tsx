import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Nfc } from "lucide-react";
import Keychain from "./Keychain";
import ShareLink from "@/components/ShareLink";
import SignalArt from "@/components/SignalArt";
import NewSeason from "@/components/NewSeason";
import Robots from "@/components/Robots";
import letters from "./letters.json";
import styles from "./key.module.css";

const title = "YZ CONTROL · 队徽钥匙扣";
const description = "转动豫章师范学院 RoboMaster 战队的 NFC 钥匙扣，看看 2026 赛场实拍和 2027 新步兵、重装的研发方向。";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/key" },
  icons: { icon: "/key/crest.svg" },
  openGraph: { title, description, url: "/key", images: ["/key/front.webp"], locale: "zh_CN" },
  twitter: { card: "summary", title, description, images: ["/key/front.webp"] },
};
export const viewport: Viewport = { themeColor: "#100c1d" };

function Signature() {
  return (
    <h1 className={styles.signature} aria-label="YZ CONTROL">
      <svg viewBox="0 0 9.91 3.4" preserveAspectRatio="none" aria-hidden="true">
        <path d={letters.yz} />
      </svg>
      <svg viewBox="9.8 0 34.2 3.4" preserveAspectRatio="none" aria-hidden="true">
        <path fillRule="evenodd" d={letters.control} />
      </svg>
    </h1>
  );
}

export default function KeyPage() {
  return (
    <main className={styles.page} id="top">
      <section className={styles.cover}>
        <div className={styles.wrap}>
          <header className={styles.bar}>
            <div className={styles.brand}>
              <Image src="/key/crest.svg" width={41} height={44} alt="" />
              <div>队徽钥匙扣<small>NFC KEYCHAIN</small></div>
            </div>
            <nav aria-label="战队链接">
              <Link href="/" prefetch={false}>战队官网 <ArrowUpRight size={16} /></Link>
              <ShareLink className={styles.share} href="/key" title={title} label="分享钥匙扣专页" iconOnly />
            </nav>
          </header>
          <div className={styles.hero}>
            <div className={styles.stage}>
              <div className={styles.dial} aria-hidden="true"><i /><i /></div>
              <SignalArt variant="orbit" className={styles.orbit} />
              <Keychain />
            </div>
            <div className={styles.intro}>
              <p className={styles.kicker}>RoboMaster Team</p>
              <Signature />
              <p className={styles.school}>豫章师范学院机甲大师战队</p>
              <div className={styles.buttons}>
                <a href="#robots" className={styles.primary}>查看机器人 <ArrowDown size={18} /></a>
                <Link href="/recruit" prefetch={false} className={styles.secondary}>加入战队 <ArrowUpRight size={18} /></Link>
              </div>
            </div>
          </div>
          <div className={styles.strip}>
            <span><Nfc size={18} /> NTAG213</span>
            <span>13.56 MHz</span>
            <span>REV. 02</span>
            <i aria-hidden="true" />
          </div>
        </div>
      </section>
      <Robots />
      <NewSeason />
      <section className={styles.team}>
        <Image src="/images/gallery/gallery-10.jpg" alt="YZ Control 战队国赛合影" fill sizes="100vw" />
        <div className={styles.wrap}>
          <p className={styles.kicker}>YZ CONTROL / EST. 2025</p>
          <h2>下一台，一起造。</h2>
          <p>我们在豫章师范学院画图、焊板、写代码。2026 年，队员们一起造出的步兵机器人拿下了 RoboMaster 步兵对抗赛全国二等奖。</p>
          <div className={styles.buttons}>
            <Link href="/recruit" prefetch={false} className={styles.primary}>加入战队 <ArrowUpRight size={18} /></Link>
            <Link href="/about" prefetch={false} className={styles.secondary}>认识我们 <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
      <footer className={styles.wrap}>
        <span>YZ CONTROL / ROBOMASTER</span>
        <a href="#top">回到顶部 <ArrowUp size={15} /></a>
      </footer>
    </main>
  );
}
