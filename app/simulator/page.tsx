import type { Metadata } from "next";
import Image from "next/image";
import { Gamepad2, Cpu, Target, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "3v3 机甲模拟器",
  description:
    "体验 RMUL 2026 高校联盟赛，组装英雄、步兵和哨兵，在浏览器里进行实时对战。",
  openGraph: {
    title: "3v3 机甲模拟器 · YZ Control",
    description: "组装模块、配置战术、在浏览器中运行 3V3 对战仿真。",
    url: "/simulator",
  },
};

const features = [
  {
    icon: Cpu,
    title: "机体组装",
    desc: "为英雄、步兵、哨兵选择底盘、枪管、装甲与模块，实时校验功率、高度与属性。",
  },
  {
    icon: Target,
    title: "实时对战",
    desc: "WASD 操控移动，鼠标瞄准射击，体验弹道、受击、过热、补弹与复活机制。",
  },
  {
    icon: Shield,
    title: "哨兵编程",
    desc: "为哨兵编写程序，或选用前线防御、补给区巡逻、控制区压制。",
  },
  {
    icon: Zap,
    title: "战术博弈",
    desc: "争夺中心控制区、管理金币经济、在 5 分钟内击垮对方胜利点。",
  },
];

export default function SimulatorPage() {
  return (
    <main className="site-main">
      <div className="site-width site-section">
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="site-kicker">RMUL 2026 / Simulator</p>
            <h1 className="site-title">3v3 机甲模拟器</h1>
            <p className="site-copy">组装英雄、步兵和哨兵，配置战术，直接在浏览器里开一局。推荐使用电脑和键鼠操作。</p>
            <div className="site-actions">
              <a href="/simulator.html" className="site-action">启动模拟器 <Gamepad2 size={20} /></a>
              <a className="site-action secondary" href="#controls">查看操作说明</a>
            </div>
          </div>
          <Image src="/images/gallery/gallery-08.jpg" alt="比赛中的英雄和步兵机器人" width={1600} height={1067}
            sizes="(max-width: 1024px) 90vw, 46vw" loading="eager" className="rounded-md" />
        </section>
        <section className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 py-14">
          {features.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="border-t border-white/20 pt-6">
              <h2 className="flex gap-3 font-bold text-xl items-center"><Icon color="var(--brand)" size={24} />{title}</h2>
              <p className="site-copy">{desc}</p>
            </article>
          ))}
        </section>
        <section id="controls" className="border-t border-white/15 pt-10">
          <p className="site-kicker">Controls</p>
          <h2 className="site-title">操作说明</h2>
          <dl className="mt-8 grid md:grid-cols-2 gap-x-12">
            {[
              ["W A S D", "移动当前选中的机器人"], ["鼠标左键", "选中己方机器人或瞄准射击"],
              ["空格", "在英雄与步兵之间切换"], ["Q", "切换自转模式"],
              ["R", "在己方补给区购买弹药"], ["哨兵", "由预设程序控制，支持自定义逻辑"],
            ].map(([key, value]) => (
              <div className="flex gap-5 border-t border-white/15 py-4" key={key}>
                <dt className="w-22 shrink-0 font-mono text-orange-400">{key}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
