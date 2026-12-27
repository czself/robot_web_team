"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Heart, MessageCircle, RotateCw, X } from "lucide-react";
import type { WallMessageWithReplies as Message, SortKey } from "@/lib/wall";
import styles from "@/app/wall/wall.module.css";

const pageSize = 10;
const date = new Intl.DateTimeFormat("zh-CN", {
  month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit",
  timeZone: "Asia/Shanghai",
});

function savedLikes(): Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem("wall:liked") || "[]");
    if (Array.isArray(ids)) return new Set(ids);
  } catch {}
  return new Set();
}

async function send(body: object) {
  const res = await fetch("/api/wall", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(data?.error || "操作失败，请稍后重试");
  return data;
}

export default function Wall() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState<{ sort: SortKey; page: number }>({ sort: "hot", page: 0 });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [reply, setReply] = useState<Message | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [liked, setLiked] = useState(savedLikes);
  const pending = useRef(new Set<string>());
  const editor = useRef<HTMLTextAreaElement>(null);
  const pages = Math.ceil(total / pageSize);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const url = `/api/wall?sort=${query.sort}&offset=${query.page * pageSize}&limit=${pageSize}`;
    fetch(url, { cache: "no-store", signal })
      .then(res => res.json())
      .then(data => {
        if (signal.aborted) return;
        if (!data.ok) throw new Error();
        setMessages(data.data);
        setTotal(data.total);
      })
      .catch(() => { if (!signal.aborted) setLoadError(true); })
      .finally(() => { if (!signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [query]);

  function load(sort = query.sort, page = query.page) {
    setLoading(true);
    setLoadError(false);
    setQuery({ sort, page });
  }

  async function like(id: string) {
    if (liked.has(id) || pending.current.has(id)) return;
    pending.current.add(id);
    setError("");
    try {
      const { likes } = await send({ action: "like", id });
      const update = (item: Message): Message => item.id === id
        ? { ...item, likes } : { ...item, replies: item.replies?.map(update) };
      setMessages(previous => previous.map(update));
      setLiked(previous => new Set(previous).add(id));
      try { localStorage.setItem("wall:liked", JSON.stringify([...savedLikes().add(id)])); } catch {}
    } catch (e) {
      setError((e as Error).message);
    } finally {
      pending.current.delete(id);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!content.trim() || submitting) return;
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      await send({ nickname, content, parentId: reply?.id ?? null });
      setContent("");
      setReply(null);
      setNotice("已提交，队员审核后会显示在留言墙。");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  function message(item: Message) {
    const voted = liked.has(item.id);
    return (
      <article key={item.id}>
        <div className={styles.byline}><strong>{item.nickname}</strong><time>{date.format(item.createdAt)}</time></div>
        <p>{item.content}</p>
        <div className={styles.tools}>
          <button disabled={voted} aria-pressed={voted} aria-label={voted ? "已点赞" : "点赞"} onClick={() => like(item.id)}>
            <Heart size={16} fill={voted ? "currentColor" : "none"} /> {item.likes}
          </button>
          {!item.parentId && <button onClick={() => {
            setReply(item);
            setNotice("");
            editor.current?.focus();
            editor.current?.scrollIntoView({ block: "center" });
          }}><MessageCircle size={16} /> 回复</button>}
        </div>
        {item.replies?.map(message)}
      </article>
    );
  }

  return (
    <div className={styles.wall}>
      <form onSubmit={submit}>
        <input id="wall-nickname" aria-label="昵称（可选）" autoComplete="nickname" value={nickname}
          placeholder="昵称（可选）" maxLength={24} onChange={e => setNickname(e.target.value)} />
        {reply && <button className={styles.reply} type="button" aria-label="取消回复" onClick={() => setReply(null)}>
          回复 @{reply.nickname} <X size={16} />
        </button>}
        <textarea id="wall-content" aria-label="留言内容" ref={editor} rows={3} maxLength={200}
          placeholder={reply ? "写下回复…" : "想对战队说点什么？"} value={content} onChange={e => setContent(e.target.value)} />
        <div className={styles.byline}>
          <span>{content.length} / 200</span>
          <button type="submit" className="site-action" disabled={!content.trim() || submitting}>
            {submitting ? "正在发送…" : reply ? "发送回复" : "发表留言"}
          </button>
        </div>
      </form>
      {notice && <p role="status">{notice}</p>}
      {error && <p role="alert">{error}</p>}
      <div className={styles.tools} id="messages">
        <button onClick={() => load("hot", 0)} aria-pressed={query.sort === "hot"}>热门</button>
        <button onClick={() => load("new", 0)} aria-pressed={query.sort === "new"}>最新</button>
        <span>{total} 条留言</span>
        <button onClick={() => load()} aria-label="刷新"><RotateCw size={17} /></button>
      </div>
      {loading ? <p>正在加载…</p> : loadError ? (
        <button className="site-link" onClick={() => load()}>加载失败，点击重试</button>
      ) : !messages.length ? <p>还没有留言，来写第一条吧。</p> : messages.map(message)}
      {pages > 1 && <nav className={styles.tools} aria-label="留言分页">
        {Array.from({ length: pages }, (_, page) => (
          <button key={page} aria-label={`第 ${page + 1} 页`} aria-current={page === query.page ? "page" : undefined}
            onClick={() => {
              load(query.sort, page);
              document.getElementById("messages")?.scrollIntoView();
            }}>{page + 1}</button>
        ))}
      </nav>}
    </div>
  );
}
