"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search, Trash2 } from "lucide-react";
import { getRecruitGroupLabel } from "@/data/team-directions";

interface RecruitEntry {
  id: string;
  name: string;
  gender: string;
  phone: string;
  email: string;
  group: string;
  note?: string;
  createdAt: number;
}

function formatTime(ms: number): string {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));
}

function csvCell(value: unknown): string {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

export default function RecruitAdmin({
  canDelete = true,
}: {
  canDelete?: boolean;
}) {
  const [entries, setEntries] = useState<RecruitEntry[]>([]);
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("全部");
  const [loading, setLoading] = useState(true);
  const [reloadTick, setReloadTick] = useState(0);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    fetch("/api/recruit", { cache: "no-store", signal })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error || "读取失败");
        }
        return json.data || [];
      })
      .then((data) => {
        if (signal.aborted) return;
        setEntries(data);
        setLoaded(true);
      })
      .catch((e: unknown) => {
        if (!signal.aborted) setError((e as Error).message || "读取失败");
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [reloadTick]);

  const reloadEntries = () => {
    setLoading(true);
    setError(null);
    setReloadTick((t) => t + 1);
  };

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const group = getRecruitGroupLabel(entry.group);
      if (groupFilter !== "全部" && group !== groupFilter) return false;
      if (!q) return true;
      return [entry.name, entry.gender, entry.phone, entry.email, group, entry.note || ""]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [entries, query, groupFilter]);

  const groupStats = useMemo(() => {
    const stats = new Map<string, number>();
    for (const entry of entries) {
      const label = getRecruitGroupLabel(entry.group);
      stats.set(label, (stats.get(label) || 0) + 1);
    }
    return Array.from(stats.entries());
  }, [entries]);

  const exportCsv = () => {
    const rows = filteredEntries.map((entry) => [
      formatTime(entry.createdAt),
      entry.name,
      entry.gender,
      entry.phone,
      entry.email,
      getRecruitGroupLabel(entry.group),
      entry.note || "",
      entry.id,
    ]);
    const headers = ["提交时间", "姓名", "性别", "电话", "邮箱", "意向组别", "备注", "ID"];
    const csv = [headers, ...rows]
      .map((row) => row.map(csvCell).join(","))
      .join("\n");
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yz-control-recruit-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteEntry = async (entry: RecruitEntry) => {
    if (!canDelete) return;
    if (deletingId) return;
    const ok = window.confirm(`确认删除 ${entry.name} 的报名记录？`);
    if (!ok) return;

    setDeletingId(entry.id);
    setError(null);
    try {
      const res = await fetch(`/api/recruit?id=${encodeURIComponent(entry.id)}`, {
        method: "DELETE",
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || "删除失败");
      }
      setEntries((prev) => prev.filter((item) => item.id !== entry.id));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-rm-brand">
            Admin Console
          </p>
          <h1 className="text-3xl font-black text-white md:text-5xl">
            报名记录
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-rm-gray">
            查看提交写入 KV 的完整招新名单，支持按组别筛选、关键字检索和一键导出 CSV。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:flex">
          <div className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 px-5 py-3.5">
            <div className="font-mono text-2xl font-black text-white">
              {entries.length}
            </div>
            <div className="text-xs text-rm-gray">总报名</div>
          </div>
          <div className="rounded-2xl border border-rm-highlight/25 bg-rm-highlight/10 px-5 py-3.5">
            <div className="font-mono text-2xl font-black text-rm-highlight">
              {filteredEntries.length}
            </div>
            <div className="text-xs text-rm-gray">当前显示</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 p-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rm-gray" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索姓名、组别、电话、邮箱或备注"
              className="h-11 w-full rounded-xl border border-[#d7c4ff]/20 bg-rm-dark/80 pl-10 pr-3.5 text-sm text-white outline-none transition-all placeholder:text-rm-gray/50 focus:border-rm-brand focus:ring-2 focus:ring-rm-brand/20"
            />
          </label>

          <button
            type="button"
            onClick={reloadEntries}
            disabled={loading}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-rm-brand/40 bg-rm-brand/10 px-4 text-sm font-bold text-rm-brand transition-colors hover:bg-rm-brand/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "读取中" : "刷新名单"}
          </button>

          <button
            type="button"
            onClick={exportCsv}
            disabled={!filteredEntries.length}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rm-highlight px-4 text-sm font-extrabold text-[#100c1d] transition-colors hover:bg-yellow-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-4 w-4" />
            导出 CSV
          </button>
        </div>

        {error && (
          <div className="mt-3 rounded-xl border border-rm-error/30 bg-rm-error/10 px-4 py-2.5 text-sm text-rm-error">
            {error}
          </div>
        )}

        {!!groupStats.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGroupFilter("全部")}
              className={`rounded-full border px-3.5 py-1 text-xs font-bold transition-all ${
                groupFilter === "全部"
                  ? "border-rm-highlight/60 bg-rm-highlight text-[#100c1d]"
                  : "border-[#d7c4ff]/15 bg-rm-dark/60 text-rm-gray hover:text-white"
              }`}
            >
              全部 {entries.length}
            </button>
            {groupStats.map(([group, count]) => (
              <button
                type="button"
                key={group}
                onClick={() => setGroupFilter(groupFilter === group ? "全部" : group)}
                className={`rounded-full border px-3.5 py-1 text-xs font-bold transition-all ${
                  groupFilter === group
                    ? "border-rm-brand/60 bg-rm-brand/20 text-white"
                    : "border-[#d7c4ff]/15 bg-rm-dark/60 text-rm-brand hover:border-rm-brand/40"
                }`}
              >
                {group} {count}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="border-b border-[#d7c4ff]/15 bg-rm-dark/55 text-xs uppercase tracking-[0.14em] text-rm-gray">
              <tr>
                <th className="px-5 py-3.5">提交时间</th>
                <th className="px-5 py-3.5">姓名</th>
                <th className="px-5 py-3.5">性别</th>
                <th className="px-5 py-3.5">电话</th>
                <th className="px-5 py-3.5">邮箱</th>
                <th className="px-5 py-3.5">组别</th>
                <th className="px-5 py-3.5">备注</th>
                {canDelete && <th className="px-5 py-3.5 text-right">操作</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d7c4ff]/10">
              {filteredEntries.map((entry) => (
                <tr key={entry.id} className="text-rm-gray transition-colors hover:bg-white/[0.03]">
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs">
                    {formatTime(entry.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-bold text-white">
                    {entry.name}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">{entry.gender}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-[#e5def5]">
                    {entry.phone}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">{entry.email}</td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span className="rounded-full border border-rm-brand/30 bg-rm-brand/10 px-2.5 py-1 text-xs font-bold text-rm-brand">
                      {getRecruitGroupLabel(entry.group)}
                    </span>
                  </td>
                  <td className="max-w-xs px-5 py-3.5 text-rm-gray">
                    {entry.note || "-"}
                  </td>
                  {canDelete && (
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => void deleteEntry(entry)}
                        disabled={deletingId === entry.id}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-rm-error/30 bg-rm-error/10 px-3 text-xs font-bold text-rm-error transition-colors hover:bg-rm-error/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === entry.id ? (
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        删除
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 p-3.5 md:hidden">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-xl border border-[#d7c4ff]/15 bg-rm-dark/70 p-4"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-white">{entry.name}</h2>
                  <p className="mt-1 font-mono text-xs text-rm-gray">
                    {formatTime(entry.createdAt)}
                  </p>
                </div>
                <span className="rounded-full border border-rm-brand/30 bg-rm-brand/10 px-2.5 py-1 text-xs font-bold text-rm-brand">
                  {getRecruitGroupLabel(entry.group)}
                </span>
              </div>
              <div className="grid gap-2 text-sm text-rm-gray">
                <div>性别：{entry.gender}</div>
                <div>电话：<span className="font-mono text-white">{entry.phone}</span></div>
                <div>邮箱：{entry.email}</div>
                <div>备注：{entry.note || "-"}</div>
              </div>
              {canDelete && (
                <button
                  type="button"
                  onClick={() => void deleteEntry(entry)}
                  disabled={deletingId === entry.id}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-rm-error/30 bg-rm-error/10 text-sm font-bold text-rm-error transition-colors hover:bg-rm-error/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deletingId === entry.id ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                  删除记录
                </button>
              )}
            </article>
          ))}
        </div>

        {loaded && !filteredEntries.length && (
          <div className="px-4 py-16 text-center text-sm text-rm-gray">
            没有匹配的报名记录
          </div>
        )}

        {!loaded && loading && (
          <div className="px-4 py-16 text-center text-sm text-rm-gray">
            正在读取报名名单…
          </div>
        )}
      </div>
    </section>
  );
}
