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
    <section aria-live="polite" className="rounded-2xl border border-rm-brand/20 bg-rm-surface/95 px-6 py-9 text-center shadow-2xl">
      {view.kind === "done" && (
        <>
          <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full border border-emerald-400/25 bg-emerald-400/10">
            <CircleCheck className="size-12 text-emerald-400" strokeWidth={1.75} />
          </div>
          <h2 className="text-3xl font-black">{view.duplicate ? "今天已打卡" : "打卡成功"}</h2>
          <p className="mt-3 text-base text-white/80">{view.name} · {view.group}</p>
          <div className="my-7 border-y border-dashed border-white/15 py-6">
            <p className="font-mono text-4xl font-bold tabular-nums">{view.time}</p>
            <p className="mt-2 text-sm text-rm-gray">{view.date} · 北京时间</p>
          </div>
          <p className="text-sm text-rm-gray">
            {view.duplicate ? "已保留今天首次打卡的时间。" : "今天的记录已保存，可以关闭页面了。"}
          </p>
        </>
      )}
      {view.kind === "waiting" && (
        <>
          <LoaderCircle className="mx-auto mb-4 size-10 animate-spin text-rm-brand" />
          <h2 className="text-xl font-bold">正在确认打卡…</h2>
        </>
      )}
      {view.kind === "empty" && (
        <>
          <SmartphoneNfc className="mx-auto mb-5 size-12 text-rm-brand" />
          <h2 className="text-2xl font-bold">请碰一下打卡牌</h2>
          <p className="mt-3 text-sm leading-6 text-rm-gray">用手机背面靠近 NFC 打卡牌，打开手机提示的链接。</p>
        </>
      )}
      {view.kind === "error" && (
        <>
          <CircleAlert className="mx-auto mb-5 size-12 text-rm-highlight" />
          <h2 className="text-2xl font-bold">打卡未确认</h2>
          <p role="alert" className="my-4 text-sm text-white/80">{view.message}</p>
          <button onClick={submit} className="h-11 w-full rounded-lg bg-rm-highlight font-bold text-black">重新打卡</button>
        </>
      )}
      {view.kind !== "waiting" && (
        <Link prefetch={false} href="/portal" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-rm-brand">
          进入队员空间 <ArrowRight className="size-4" />
        </Link>
      )}
    </section>
  );
}
