"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { regions, rmul2026Teams } from "@/data/rmul2026";
import styles from "./teams.module.css";

const pageSize = 24;
const normalize = (s: string) => s.replace(/\s/g, "").toLowerCase();

export default function TeamList() {
  const [term, setTerm] = useState("");
  const [region, setRegion] = useState("");
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const query = normalize(term);
  const matches = rmul2026Teams.filter(team =>
    (!region || region === team.region) &&
    (!query || normalize(team.school).includes(query) || normalize(team.team).includes(query))
  );
  const total = Math.ceil(matches.length / pageSize);
  function jump(next: number) {
    top.current?.scrollIntoView();
    setPage(next);
  }

  return (
    <div className={styles.list} ref={top}>
      <div className={styles.filters}>
        <label>
          <Search size={18} />
          <input aria-label="搜索学校或战队" type="search" placeholder="搜索学校或战队" value={term}
            onChange={e => { setTerm(e.target.value); setPage(0); }} />
        </label>
        <select aria-label="选择赛区" value={region} onChange={e => { setRegion(e.target.value); setPage(0); }}>
          <option value="">全部赛区</option>
          {regions.map(r => <option value={r.name} key={r.name}>{r.name} · {r.date}</option>)}
        </select>
        <button type="button" onClick={() => { setRegion(""); setTerm(""); setPage(0); }}>重置</button>
      </div>
      <p role="status">共 {regions.length} 个赛区 · {rmul2026Teams.length} 条参赛记录，匹配 {matches.length} 条</p>
      {!total ? <p>没有找到匹配的队伍，试试缩短关键词或切换赛区。</p> : (
        <>
          <ul>
            {matches.slice(page * pageSize, (page + 1) * pageSize).map(team => (
              <li key={`${team.school}-${team.region}-${team.team}`} data-home={team.school === "豫章师范学院"}>
                <div><b>{team.school}</b><span>{team.team}</span></div>
                <small>{team.region}<br />{team.date}</small>
              </li>
            ))}
          </ul>
          {total > 1 && <nav aria-label="名单翻页">
            <button disabled={!page} onClick={() => jump(page - 1)}><ArrowLeft size={16} />上一页</button>
            {page + 1} / {total}
            <button disabled={page + 1 >= total} onClick={() => jump(page + 1)}>下一页<ArrowRight size={16} /></button>
          </nav>}
        </>
      )}
    </div>
  );
}
