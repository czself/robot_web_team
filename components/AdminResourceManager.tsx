"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Save, Trash2 } from "lucide-react";
import type { TeamResource } from "@/data/portal";
import { RESOURCE_CATEGORIES } from "@/data/team-directions";

const categories = RESOURCE_CATEGORIES;
const levels: TeamResource["level"][] = ["入门", "进阶", "项目", "规范"];

export default function AdminResourceManager({
  initialResources,
}: {
  initialResources: TeamResource[];
}) {
  const router = useRouter();
  const [resources, setResources] = useState(initialResources);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setResource = (id: string, patch: Partial<TeamResource>) => {
    setResources((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    setError(null);
  };

  const saveResource = async (resource: TeamResource) => {
    if (busyId) return;
    setBusyId(resource.id);
    setError(null);
    try {
      const res = await fetch("/api/portal/resources", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resource),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "保存失败");
      setResource(resource.id, json.data);
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const removeResource = async (resource: TeamResource) => {
    if (busyId) return;
    setBusyId(resource.id);
    setError(null);
    try {
      const res = await fetch(
        `/api/portal/resources?id=${encodeURIComponent(resource.id)}`,
        { method: "DELETE" }
      );
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "删除失败");
      setResources((prev) => prev.filter((item) => item.id !== resource.id));
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70">
      <div className="border-b border-[#d7c4ff]/15 px-6 py-4">
        <h3 className="font-black text-white">资料索引管理</h3>
        <p className="mt-1 text-xs text-rm-gray">
          所有资料均可编辑和删除。
        </p>
      </div>

      {error && (
        <div className="mx-6 mt-4 rounded-xl border border-rm-error/30 bg-rm-error/10 px-3 py-2 text-sm text-rm-error">
          {error}
        </div>
      )}

      <div className="divide-y divide-[#d7c4ff]/10">
        {resources.map((resource) => {
          return (
            <div
              key={resource.id}
              className="grid gap-3 px-5 py-4 text-sm xl:grid-cols-[1fr_130px_110px_1fr_150px]"
            >
              <div className="space-y-2">
                <input
                  value={resource.title}
                  onChange={(e) => setResource(resource.id, { title: e.target.value })}
                  className="h-9 w-full rounded-lg border border-white/10 bg-rm-dark/70 px-3 text-sm font-bold text-white outline-none focus:border-rm-brand/50"
                />
                <input
                  value={resource.href}
                  onChange={(e) => setResource(resource.id, { href: e.target.value })}
                  className="h-9 w-full rounded-lg border border-white/10 bg-rm-dark/70 px-3 font-mono text-xs text-rm-gray outline-none focus:border-rm-brand/50"
                />
              </div>

              <select
                value={resource.category}
                onChange={(e) =>
                  setResource(resource.id, {
                    category: e.target.value as TeamResource["category"],
                  })
                }
                className="h-9 rounded-lg border border-white/10 bg-rm-dark/70 px-2 text-sm text-white outline-none focus:border-rm-brand/50"
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>

              <select
                value={resource.level}
                onChange={(e) =>
                  setResource(resource.id, {
                    level: e.target.value as TeamResource["level"],
                  })
                }
                className="h-9 rounded-lg border border-white/10 bg-rm-dark/70 px-2 text-sm text-white outline-none focus:border-rm-brand/50"
              >
                {levels.map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>

              <textarea
                value={resource.summary}
                onChange={(e) => setResource(resource.id, { summary: e.target.value })}
                rows={3}
                className="rounded-lg border border-white/10 bg-rm-dark/70 px-3 py-2 text-sm text-rm-gray outline-none focus:border-rm-brand/50"
              />

              <div className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={() => void saveResource(resource)}
                  disabled={busyId === resource.id}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rm-brand/30 bg-rm-brand/10 text-rm-brand transition-colors hover:bg-rm-brand/15 disabled:opacity-40"
                  aria-label="保存资料"
                  title="保存资料"
                >
                  {busyId === resource.id ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void removeResource(resource)}
                  disabled={busyId === resource.id}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rm-error/30 bg-rm-error/10 text-rm-error transition-colors hover:bg-rm-error/15 disabled:opacity-40"
                  aria-label="删除资料"
                  title="删除资料"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
