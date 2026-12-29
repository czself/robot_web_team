"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Badge, Lock, LogIn } from "lucide-react";
import { safeInternalPath } from "@/lib/security";

export default function LoginForm({ onCheckInLogin }: {
  onCheckInLogin?: (mustChangePassword: boolean) => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "登录失败");
      if (onCheckInLogin) {
        onCheckInLogin(Boolean(json.data?.mustChangePassword));
        return;
      }
      router.replace(
        json.data?.mustChangePassword
          ? "/portal?password=required"
          : safeInternalPath(searchParams.get("next"))
      );
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#d7c4ff]/20 bg-[#1b152f]/85 p-6 shadow-[0_24px_56px_rgba(5,3,14,0.48)] backdrop-blur md:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-rm-highlight/10 blur-3xl" />

      <form className="relative" onSubmit={submit}>
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-rm-brand">
          Member Access
        </p>
        <h2 className="text-3xl font-black text-white">队员登录</h2>
        <p className="mt-3 text-sm leading-7 text-rm-gray">
          {onCheckInLogin
            ? "请用自己的队员账号登录。登录后自动打卡，无需再碰一次。"
            : "没有队员账号？请联系战队管理员。"}
        </p>

        <div className="mt-7 space-y-4">
          <label className="relative block">
            <span className="sr-only">学号或用户名</span>
            <Badge className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rm-gray" />
            <input
              id="login-username"
              name="username"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              inputMode="numeric"
              placeholder="学号 / 用户名"
              className="h-12 w-full rounded-xl border border-[#d7c4ff]/20 bg-rm-dark/80 pl-10 pr-3.5 text-sm text-white outline-none transition-all placeholder:text-rm-gray/50 focus:border-rm-brand focus:ring-2 focus:ring-rm-brand/20"
            />
          </label>

          <label className="relative block">
            <span className="sr-only">密码</span>
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rm-gray" />
            <input
              id="login-password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="密码"
              className="h-12 w-full rounded-xl border border-[#d7c4ff]/20 bg-rm-dark/80 pl-10 pr-3.5 text-sm text-white outline-none transition-all placeholder:text-rm-gray/50 focus:border-rm-brand focus:ring-2 focus:ring-rm-brand/20"
            />
          </label>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rm-error/30 bg-rm-error/10 px-4 py-2.5 text-sm text-rm-error"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!username.trim() || !password || loading}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#ffe869] to-[#f5d338] px-5 text-sm font-extrabold text-[#100c1d] shadow-[0_8px_24px_rgba(255,228,84,0.18)] transition-all hover:-translate-y-0.5 hover:from-[#fff19c] hover:to-[#ffe454] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <LogIn className="h-4 w-4" />
          {loading ? "登录中..." : onCheckInLogin ? "登录并打卡" : "进入队员空间"}
        </button>
      </form>
    </div>
  );
}
