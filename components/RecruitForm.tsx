"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { teamGroups } from "@/data/members";
import type { RecruitDirectionKey } from "@/data/team-directions";
import styles from "@/app/recruit/recruit.module.css";

export default function RecruitForm({ initialGroup }: { initialGroup?: RecruitDirectionKey }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [noteLength, setNoteLength] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const entry = Object.fromEntries(new FormData(event.currentTarget));
    const name = String(entry.name).trim();
    if (!name) {
      setError("请填写姓名");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/recruit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      const json = await response.json().catch(() => null);
      if (!response.ok || !json?.ok) {
        setError(json?.error || "未能提交，请稍后重试");
        return;
      }
      setSubmitted(name);
    } catch {
      setError("网络连接中断，请稍后重试。");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) return (
    <div className={styles.form} role="status">
      <CircleCheck size={44} color="var(--brand)" />
      <h2>报名成功</h2>
      <p>{submitted}，已收到你的报名。负责人会通过电话或邮件联系你，请留意后续通知。</p>
      <a className="site-action" href="#contact">查看招新群</a>
      <button type="button" className="site-link" onClick={() => { setSubmitted(""); setNoteLength(0); }}>
        再填一份
      </button>
    </div>
  );

  return (
    <form className={styles.form} onSubmit={submit} onInput={() => setError("")}>
      <h2>填写报名信息</h2>
      <fieldset>
        <legend>意向组别</legend>
        <div className={styles.options}>
          {teamGroups.map((group) => (
            <label key={group.id}>
              <input type="radio" name="group" value={group.id} required defaultChecked={initialGroup === group.id} />
              <span>{group.name}<small>{group.summary}</small></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.pair}>
        <label>姓名
          <input id="recruit-name" name="name" autoComplete="name" maxLength={24} placeholder="真实姓名" required />
        </label>
        <fieldset>
          <legend>性别</legend>
          <div className={styles.options}>
            {["男", "女", "其他"].map(value => (
              <label key={value}>
                <input type="radio" name="gender" value={value} required /><span>{value}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <label>手机号
        <input id="recruit-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel"
          pattern="1[3-9][0-9]{9}" maxLength={11} placeholder="11 位手机号码" title="请填写正确的 11 位手机号" required />
      </label>
      <label>邮箱
        <input id="recruit-email" name="email" type="email" autoComplete="email" placeholder="常用邮箱" required />
      </label>
      <label>备注 <span>选填 · {noteLength}/200</span>
        <textarea id="recruit-note" name="note" placeholder="想做什么项目？有过哪些动手经历？"
          rows={2} maxLength={200} onChange={e => setNoteLength(e.target.value.length)} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="site-action" type="submit" disabled={submitting}>
        {submitting ? "正在提交…" : "提交报名"}<ArrowUpRight size={18} />
      </button>
      <p>提交即表示同意战队使用以上信息与你联系，仅用于招新。</p>
    </form>
  );
}
