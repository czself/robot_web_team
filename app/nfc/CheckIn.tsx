"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, SmartphoneNfc } from "lucide-react";
import LoginForm from "@/components/LoginForm";
import PasswordChangeForm from "@/components/PasswordChangeForm";

type View =
  | { kind: "waiting" | "login" | "password" | "empty" }
  | { kind: "error"; message: string }
  | { kind: "done"; name: string; group: string; date: string; time: string; duplicate: boolean };

export default function CheckIn() {
  const [view, setView] = useState<View>({ kind: "waiting" });
  const pending = useRef(false);

  const submit = useCallback(async () => {
    if (pending.current) return;
    // Keep the tag code out of HTTP navigation logs and login redirects.
    const code = window.location.hash.slice(1);
    if (!code) {
      setView({ kind: "empty" });
      return;
    }
    pending.current = true;
    setView({ kind: "waiting" });
    try {
      const res = await fetch("/api/portal/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const json = await res.json().catch(() => null);
      if (res.status === 401) {
        setView({ kind: "login" });
      } else if (json?.code === "PASSWORD_REQUIRED") {
        setView({ kind: "password" });
      } else if (res.ok && json?.ok && json.data?.time) {
        window.history.replaceState(null, "", window.location.pathname);
        setView({ kind: "done", ...json.data });
      } else {
        setView({ kind: "error", message: json?.error || "服务器未确认打卡，请重试。" });
      }
    } catch {
      setView({ kind: "error", message: "连接失败，请检查网络后重试。" });
    } finally {
      pending.current = false;
    }
  }, []);

  useEffect(() => {
    // Only submit when a phone actually opens the page, never during prerender.
    function scan() {
      if (document.visibilityState !== "visible") {
        document.addEventListener("visibilitychange", scan, { once: true });
        return;
      }
      void submit();
    }
    const timer = window.setTimeout(scan, 0);
    window.addEventListener("hashchange", scan);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", scan);
      window.removeEventListener("hashchange", scan);
    };
  }, [submit]);

  if (view.kind === "login") {
    return <LoginForm onCheckInLogin={(mustChange) => {
      if (mustChange) setView({ kind: "password" });
      else void submit();
    }} />;
  }
  if (view.kind === "password") {
    return <PasswordChangeForm onPasswordChanged={() => setView({ kind: "login" })} />;
  }

  return (
    <section
      aria-live="polite"
      className="relative overflow-hidden rounded-2xl border border-[#d7c4ff]/20 bg-[#1b152f]/90 px-6 py-10 text-center shadow-[0_24px_60px_rgba(5,3,14,0.55)] backdrop-blur"
    >
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-rm-brand/60 to-transparent" />
      {view.kind === "done" && (
        <>
          <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/12 shadow-[0_0_28px_rgba(52,211,153,0.18)]">
            <CircleCheck className="size-11 text-emerald-400" strokeWidth={1.75} />
          </div>
          <h2 className="text-3xl font-black text-white">{view.duplicate ? "今天已打卡" : "打卡成功"}</h2>
          <p className="mt-3 text-base text-white/80">{view.name} · {view.group}</p>
          <div className="my-7 rounded-xl border border-[#d7c4ff]/15 bg-rm-dark/65 py-5">
            <p className="font-mono text-4xl font-bold tabular-nums text-white">{view.time}</p>
            <p className="mt-2 font-mono text-xs text-rm-gray">{view.date} · 北京时间</p>
          </div>
          <p className="text-sm text-rm-gray">
            {view.duplicate ? "已保留今天首次打卡的时间。" : "今天的记录已保存，可以关闭页面了。"}
          </p>
        </>
      )}
      {view.kind === "waiting" && (
        <>
          <div className="mx-auto mb-5 grid size-18 place-items-center rounded-full border border-rm-brand/25 bg-rm-brand/10">
            <LoaderCircle className="size-9 animate-spin text-rm-brand" />
          </div>
          <h2 className="text-xl font-bold text-white">正在确认打卡…</h2>
        </>
      )}
      {view.kind === "empty" && (
        <>
          <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full border border-rm-brand/30 bg-rm-brand/12 shadow-[0_0_28px_rgba(196,166,255,0.16)]">
            <SmartphoneNfc className="size-10 text-rm-brand" strokeWidth={1.75} />
          </div>
          <h2 className="text-2xl font-black text-white">请碰一下打卡牌</h2>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-rm-gray">
            用手机背面靠近战队 NFC 打卡牌，点击手机弹出的链接即可完成打卡。
          </p>
        </>
      )}
      {view.kind === "error" && (
        <>
          <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full border border-rm-highlight/35 bg-rm-highlight/12">
            <CircleAlert className="size-10 text-rm-highlight" strokeWidth={1.75} />
          </div>
          <h2 className="text-2xl font-black text-white">打卡未确认</h2>
          <p role="alert" className="my-4 rounded-xl border border-rm-error/25 bg-rm-error/10 px-4 py-2.5 text-sm text-rm-error">
            {view.message}
          </p>
          <button
            type="button"
            onClick={submit}
            className="h-11 w-full rounded-xl bg-gradient-to-br from-[#ffe869] to-[#f5d338] font-extrabold text-[#100c1d] transition-all hover:from-[#fff19c] hover:to-[#ffe454]"
          >
            重新打卡
          </button>
        </>
      )}
      {view.kind !== "waiting" && (
        <Link
          prefetch={false}
          href="/portal"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-rm-brand/30 bg-rm-brand/10 px-4 py-2 text-sm font-bold text-rm-brand transition-colors hover:border-rm-brand hover:text-white"
        >
          进入队员空间 <ArrowRight className="size-4" />
        </Link>
      )}
    </section>
  );
}
