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

const controls: Array<[string[], string]> = [
  [["W", "A", "S", "D"], "移动当前选中的机器人"],
  [["鼠标左键"], "选中己方机器人或瞄准射击"],
  [["Space"], "在英雄与步兵之间切换"],
  [["Q"], "切换小陀螺 / 自转模式"],
  [["R"], "在己方补给区购买弹药"],
  [["哨兵"], "由预设程序控制，支持自定义逻辑"],
];

export default function SimulatorPage() {
  return (
    <main className="site-main">
      <div className="site-width site-section">
        <section className="grid items-center gap-10 lg:grid-cols-[46%_1fr]">
          <div>
            <p className="site-kicker">RMUL 2026 / Simulator</p>
            <h1 className="site-title">3v3 机甲模拟器</h1>
            <p className="site-copy">组装英雄、步兵和哨兵，配置战术，直接在浏览器里开一局。推荐使用电脑和键鼠操作。</p>
            <div className="site-actions">
              <a href="/simulator.html" className="site-action">启动模拟器 <Gamepad2 size={20} /></a>
              <a className="site-action secondary" href="#controls">查看操作说明</a>
            </div>
          </div>
          <div className="site-photo aspect-[1.5]">
            <Image
              src="/images/gallery/gallery-08.jpg"
              alt="比赛中的英雄和步兵机器人"
              width={1600}
              height={1067}
              sizes="(max-width: 1024px) 90vw, 48vw"
              loading="eager"
            />
            <span className="site-photo-tag">RMUL 2026 · 3V3 ARENA</span>
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 py-14">
          {features.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c4a6ff]/40"
            >
              <div className="mb-5 inline-grid size-11 place-items-center rounded-xl border border-rm-brand/30 bg-rm-brand/10 text-rm-brand">
                <Icon size={21} />
              </div>
              <h2 className="text-lg font-extrabold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-rm-gray">{desc}</p>
            </article>
          ))}
        </section>

        <section id="controls" className="border-t border-[#d7c4ff]/15 pt-12">
          <p className="site-kicker">Controls</p>
          <h2 className="site-title">操作说明</h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {controls.map(([keys, value]) => (
              <div
                key={keys.join("-")}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#d7c4ff]/15 bg-[#1b152f]/60 px-5 py-4"
              >
                <dt className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {keys.map((k) => (
                    <kbd
                      key={k}
                      className="inline-flex min-w-8 items-center justify-center rounded-lg border border-rm-brand/35 bg-[#100c1d] px-2.5 py-1 font-mono text-xs font-bold text-rm-highlight shadow-[inset_0_-2px_0_rgba(196,166,255,0.2)]"
                    >
                      {k}
                    </kbd>
                  ))}
                </dt>
                <dd className="text-right text-sm text-[#e6dff5]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
