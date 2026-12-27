import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TeamList from "./TeamList";

export const metadata = {
  title: "RoboMaster 2026 参赛队伍",
  description: "按学校、战队名称或赛区查询 RoboMaster 2026 高校联盟赛名单。",
};

export default function TeamsPage() {
  return (
    <main className="site-main">
      <section className="site-width site-section">
        <p className="site-kicker">RMUL / 2026</p>
        <h1 className="site-title">高校联盟赛参赛名单</h1>
        <TeamList />
        <Link className="site-link" href="/#teams" prefetch={false}><ArrowLeft size={16} />返回赛季战绩</Link>
      </section>
    </main>
  );
}
