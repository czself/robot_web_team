import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircuitBoard, Cog } from "lucide-react";
import RecruitForm from "@/components/RecruitForm";
import CopyTextButton from "@/components/CopyTextButton";
import { teamGroups } from "@/data/members";
import { isRecruitDirectionKey } from "@/data/team-directions";
import styles from "./recruit.module.css";

export const metadata = {
  title: "招新报名",
  description: "报名加入豫章师范学院 YZ Control 战队。了解机械组、电控组的训练内容和报名流程。",
};

const steps = [
  ["在线报名", "选择意向组别，留下电话和邮箱。"],
  ["技术交流", "准备一分钟的自我介绍，聊聊你想做的项目。"],
  ["基础考核", "完成对应组别的入门任务，分享你的做法。"],
  ["训练营", "跟着队员拆装、调试，参与小组项目。"],
  ["正式入队", "认领机械或电控模块，一起准备比赛。"],
];

const faq = [
  ["零基础可以报名吗？", "可以。大一、大二同学优先，训练会从识图建模或点亮 LED 开始。"],
  ["视觉和算法选哪个组？", "请选择电控组。可以在备注里写下你感兴趣的方向。"],
  ["每周需要投入多久？", "每周有固定训练和项目协作，请预留课余时间。具体安排在招新群里通知。"],
  ["报名后怎么联系？", "负责人会通过电话或邮件通知交流时间，请保持联系方式可用。"],
];

export default async function RecruitPage({ searchParams }: {
  searchParams: Promise<{ group?: string | string[] }>;
}) {
  const { group } = await searchParams;
  const initial = typeof group === "string" && isRecruitDirectionKey(group) ? group : undefined;
  return (
    <main className="site-main">
      <div className={`site-width ${styles.layout}`}>
        <section className={styles.intro}>
          <p className="site-kicker">Recruitment</p>
          <h1 className="site-title">加入 YZ CONTROL</h1>
          <p className="site-copy">从第一张图纸、第一块开发板开始，跟队友一起造一台真正能上场的机器人。零基础也欢迎。</p>
          <div className={styles.links}>
            <a href="#form">立即报名</a>
            <a href="#tracks">了解方向</a>
            <a href="#contact">招新 QQ 群</a>
          </div>
          <div className={`site-photo ${styles.introPhoto}`}>
            <Image
              src="/images/gallery/gallery-03.jpg"
              width={1706}
              height={1279}
              sizes="(max-width: 860px) 0px, 40vw"
              loading="eager"
              alt="队员在赛场边观察对抗"
            />
            <span className="site-photo-tag">2026 · 赛场观战与复盘</span>
          </div>
        </section>
        <div id="form"><RecruitForm key={initial ?? "none"} initialGroup={initial} /></div>
      </div>

      <section className={`site-width ${styles.tracks}`} id="tracks">
        {teamGroups.map(direction => {
          const Icon = direction.id === "mechanical" ? Cog : CircuitBoard;
          return (
            <article key={direction.id} className={styles.trackCard}>
              <div className={styles.trackHead}>
                <span className={styles.trackIcon}><Icon size={22} /></span>
                <div>
                  <h2>{direction.name}</h2>
                  <span>{direction.nameEn}</span>
                </div>
              </div>
              <p className="site-copy">{direction.description}</p>
              <ul className={styles.skillList}>
                {direction.skills.map(skill => <li key={skill} className="site-pill">{skill}</li>)}
              </ul>
              <Link className="site-link" href={`/tech?group=${direction.id}#training`} prefetch={false}>
                查看{direction.name}培养路线 <ArrowUpRight size={15} />
              </Link>
            </article>
          );
        })}
      </section>

      <section className={`site-width ${styles.processFaq}`}>
        <div>
          <p className="site-kicker">Process</p>
          <h2>报名流程</h2>
          <ol className={styles.stepList}>
            {steps.map(([title, desc], idx) => (
              <li key={title}>
                <span>0{idx + 1}</span>
                <div>
                  <b>{title}</b>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="site-kicker">FAQ</p>
          <h2>常见问题</h2>
          <div className={styles.faqList}>
            {faq.map(([q, a], idx) => (
              <details key={q} open={idx === 0}>
                <summary>{q}<i aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`site-width ${styles.contactWrap}`} id="contact">
        <div className={styles.contact}>
          <div>
            <p className="site-kicker">Contact</p>
            <h2>招新 QQ 群</h2>
            <div className={styles.qqRow}>
              <strong>484851368</strong>
              <CopyTextButton
                text="484851368"
                label="复制群号"
                copiedLabel="已复制群号"
                className={styles.copyBtn}
              />
            </div>
            <p className="site-copy">用 QQ 搜索群号或扫描二维码，备注姓名和意向组别。群内发布训练通知，也可以向队员提问。</p>
          </div>
          <a href="/images/qq-group-qr.jpg" target="_blank" rel="noopener noreferrer" className={styles.qrFrame}>
            <Image src="/images/qq-group-qr.jpg" width={1284} height={2280} sizes="200px" alt="打开战队招新 QQ 群二维码原图" />
            <span>点击查看原图</span>
          </a>
        </div>
      </section>
    </main>
  );
}
