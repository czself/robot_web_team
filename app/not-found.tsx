import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="site-main relative flex items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute top-1/3 size-96 rounded-full bg-violet-600/20 blur-[130px]" />
      <section className="site-width relative py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#d7c4ff]/20 bg-[#1b152f]/80 p-8 text-center shadow-[0_24px_56px_rgba(5,3,14,0.5)] backdrop-blur md:p-12">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl border border-rm-brand/30 bg-rm-brand/10 text-rm-brand">
            <Compass size={30} />
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-rm-highlight">
            Error 404 // Signal Lost
          </p>
          <h1 className="mt-3 text-3xl font-black text-white md:text-5xl">
            页面未找到
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-rm-gray">
            你访问的链接可能已调整或不存在。可以回到首页查看 2027 新车与赛场实拍，或前往招新页面了解战队。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" prefetch={false} className="site-action">
              <ArrowLeft size={17} /> 返回首页
            </Link>
            <Link href="/about" prefetch={false} className="site-action secondary">
              战队介绍 <ArrowUpRight size={17} />
            </Link>
            <Link href="/recruit" prefetch={false} className="site-action secondary">
              招新报名 <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
