"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Search, Sparkles } from "lucide-react";
import { regions, rmul2026Teams } from "@/data/rmul2026";
import styles from "./teams.module.css";

const pageSize = 24;
const HOME_SCHOOL = "豫章师范学院";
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
  const isHomeFilter = term === HOME_SCHOOL && !region;

  function jump(next: number) {
    top.current?.scrollIntoView();
    setPage(next);
  }

  return (
    <div className={styles.list} ref={top}>
      <div className={styles.filters}>
        <label className={styles.search}>
          <Search size={17} />
          <input
            aria-label="搜索学校或战队"
            type="search"
            placeholder="搜索学校或战队名称…"
            value={term}
            onChange={e => { setTerm(e.target.value); setPage(0); }}
          />
        </label>
        <select aria-label="选择赛区" value={region} onChange={e => { setRegion(e.target.value); setPage(0); }}>
          <option value="">全部赛区（{regions.length}）</option>
          {regions.map(r => <option value={r.name} key={r.name}>{r.name} · {r.date}</option>)}
        </select>
        <button
          type="button"
          className={styles.homeBtn}
          aria-pressed={isHomeFilter}
          onClick={() => {
            if (isHomeFilter) { setTerm(""); }
            else { setRegion(""); setTerm(HOME_SCHOOL); }
            setPage(0);
          }}
        >
          <Sparkles size={15} />定位本校
        </button>
        {(term || region) && (
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => { setRegion(""); setTerm(""); setPage(0); }}
          >
            <RotateCcw size={15} />重置
          </button>
        )}
      </div>

      <p role="status" className={styles.meta}>
        共 <strong>{regions.length}</strong> 个赛区 · <strong>{rmul2026Teams.length}</strong> 条参赛记录，当前匹配 <em>{matches.length}</em> 条
      </p>

      {!total ? (
        <div className={styles.empty}>没有找到匹配的队伍，试试缩短关键词或切换赛区。</div>
      ) : (
        <>
          <ul className={styles.grid}>
            {matches.slice(page * pageSize, (page + 1) * pageSize).map(team => {
              const isHome = team.school === HOME_SCHOOL;
              return (
                <li key={`${team.school}-${team.region}-${team.team}`} data-home={isHome || undefined}>
                  <div className={styles.schoolBlock}>
                    <div className={styles.schoolTitle}>
                      <b>{team.school}</b>
                      {isHome && <span className={styles.homeBadge}>本校战队</span>}
                    </div>
                    <span className={styles.teamName}>{team.team}</span>
                  </div>
                  <div className={styles.regionBlock}>
                    <span className={styles.regionPill}>{team.region}</span>
                    <small>{team.date}</small>
                  </div>
                </li>
              );
            })}
          </ul>
          {total > 1 && (
            <nav aria-label="名单翻页" className={styles.pager}>
              <button type="button" disabled={!page} onClick={() => jump(page - 1)}>
                <ArrowLeft size={16} />上一页
              </button>
              <span>{page + 1} / {total}</span>
              <button type="button" disabled={page + 1 >= total} onClick={() => jump(page + 1)}>
                下一页<ArrowRight size={16} />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
