"use client";

import { useMemo, useState } from "react";
import { Check, RefreshCw, Trash2 } from "lucide-react";
import type { WallMessageWithReplies } from "@/lib/wall";

function formatTime(ms: number): string {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));
}

function flattenMessages(messages: WallMessageWithReplies[]) {
  return messages.flatMap((message) => [
    { ...message, depth: 0 },
    ...(message.replies || []).map((reply) => ({ ...reply, depth: 1 })),
  ]);
}

type StatusFilter = "all" | "pending" | "approved";

export default function AdminWallManager({
  initialMessages,
  canDelete = true,
}: {
  initialMessages: WallMessageWithReplies[];
  canDelete?: boolean;
}) {
  const [messages, setMessages] = useState(flattenMessages(initialMessages));
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pendingCount = useMemo(
    () => messages.filter((m) => (m.status ?? "approved") === "pending").length,
    [messages]
  );

  const visibleMessages = useMemo(() => {
    if (filter === "all") return messages;
    return messages.filter((m) => (m.status ?? "approved") === filter);
  }, [messages, filter]);

  const deleteMessage = async (id: string) => {
    if (!canDelete) return;
    if (busyId) return;
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/wall?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "删除失败");
      setMessages((prev) => prev.filter((message) => message.id !== id));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const approveMessage = async (id: string) => {
    if (!canDelete || busyId) return;
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch("/api/wall", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "approved" }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "审核失败");
      setMessages((prev) =>
        prev.map((message) =>
          message.id === id ? { ...message, status: "approved" } : message
        )
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70">
      <div className="flex flex-col gap-4 border-b border-[#d7c4ff]/15 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black text-white">留言管理</h2>
            {pendingCount > 0 && (
              <span className="rounded-full border border-rm-highlight/40 bg-rm-highlight/15 px-2.5 py-0.5 font-mono text-xs font-bold text-rm-highlight">
                {pendingCount} 条待审核
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-rm-gray">
            管理员可审核待显示内容，并删除不合适的留言或回复。
          </p>
        </div>

        <div className="inline-flex gap-1.5 rounded-xl border border-[#d7c4ff]/15 bg-rm-dark/70 p-1">
          {(
            [
              ["all", `全部 ${messages.length}`],
              ["pending", `待审核 ${pendingCount}`],
              ["approved", `已显示 ${messages.length - pendingCount}`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                filter === key
                  ? "bg-rm-highlight text-[#100c1d]"
                  : "text-rm-gray hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mx-6 mt-4 rounded-xl border border-rm-error/30 bg-rm-error/10 px-4 py-2.5 text-sm text-rm-error">
          {error}
        </div>
      )}

      <div className="divide-y divide-[#d7c4ff]/10">
        {visibleMessages.map((message) => (
          <article
            key={message.id}
            className="grid gap-3 px-6 py-4 text-sm transition-colors hover:bg-white/[0.02] md:grid-cols-[1fr_150px_80px_180px] md:items-center"
          >
            <div className={message.depth ? "border-l-2 border-rm-brand/40 pl-4" : ""}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="font-bold text-white">{message.nickname}</span>
                {message.depth ? (
                  <span className="rounded-full border border-rm-brand/30 bg-rm-brand/10 px-2 py-0.5 text-[10px] font-bold text-rm-brand">
                    回复
                  </span>
                ) : (
                  <span className="rounded-full border border-[#d7c4ff]/20 bg-white/[0.05] px-2 py-0.5 text-[10px] font-bold text-[#dfd5f2]">
                    主留言
                  </span>
                )}
                {(message.status ?? "approved") === "pending" ? (
                  <span className="rounded-full border border-rm-highlight/35 bg-rm-highlight/15 px-2 py-0.5 text-[10px] font-bold text-rm-highlight">
                    待审核
                  </span>
                ) : (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    已显示
                  </span>
                )}
              </div>
              <p className="whitespace-pre-wrap break-words leading-7 text-[#ddd6ec]">
                {message.content}
              </p>
            </div>
            <div className="font-mono text-xs text-rm-gray">
              {formatTime(message.createdAt)}
            </div>
            <div className="font-mono text-sm text-rm-brand">{message.likes} 赞</div>
            {canDelete ? (
              <div className="flex gap-2">
                {(message.status ?? "approved") === "pending" && (
                  <button
                    type="button"
                    onClick={() => void approveMessage(message.id)}
                    disabled={busyId === message.id}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-400/12 px-3 text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-400/20 disabled:opacity-40"
                  >
                    {busyId === message.id ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    )}
                    通过
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void deleteMessage(message.id)}
                  disabled={busyId === message.id}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-rm-error/30 bg-rm-error/10 px-3 text-xs font-bold text-rm-error transition-colors hover:bg-rm-error/20 disabled:opacity-40"
                >
                  {busyId === message.id ? (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  删除
                </button>
              </div>
            ) : (
              <div className="inline-flex h-9 items-center justify-center rounded-xl border border-[#d7c4ff]/15 bg-white/[0.03] px-3 text-xs text-rm-gray">
                只读
              </div>
            )}
          </article>
        ))}

        {!visibleMessages.length && (
          <div className="px-6 py-16 text-center text-sm text-rm-gray">
            {filter === "pending" ? "当前没有待审核留言" : "暂无留言"}
          </div>
        )}
      </div>
    </section>
  );
}
