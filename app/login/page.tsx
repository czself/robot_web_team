import { Suspense } from "react";
import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "队员登录",
  description: "登录 YZ Control 队员空间，查看个人打卡状态、训练资料和项目链接。",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="site-main flex items-center">
      <div className="site-width site-section grid items-center gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
        <section>
          <p className="site-kicker">Member portal</p>
          <h1 className="site-title">战队工作台</h1>
          <p className="site-copy">使用队内账号登录，查看今日打卡状态、训练资料和项目链接。首次登录需要修改初始密码。</p>
          <div className="site-photo hidden mt-8 aspect-[16/9] lg:block">
            <Image
              src="/images/gallery/gallery-02.jpg"
              width={1920}
              height={1080}
              alt="赛场上的 YZ Control 操作间"
              sizes="(min-width:1024px) 46vw, 0px"
            />
            <span className="site-photo-tag">2026 · 赛场操作间</span>
          </div>
        </section>
        <Suspense fallback={<div className="h-96 rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/60" />}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
