import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { beijingDate, beijingTime, listAttendance, validDay } from "@/lib/attendance";
import { requireAdmin } from "@/lib/session";

export const metadata = { title: "打卡记录" };

export default async function AttendancePage({ searchParams }: {
  searchParams: Promise<{ date?: string | string[] }>;
}) {
  await requireAdmin();
  const today = beijingDate();
  const { date } = await searchParams;
  const day = validDay(date) && date <= today ? date : today;
  const records = await listAttendance(day);

  return (
    <section className="space-y-5">
      <Link href="/portal/admin" className="text-sm text-rm-gray hover:text-white">← 队内后台</Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-3 text-3xl font-black">
            <CalendarCheck className="text-rm-brand" />打卡记录
          </h2>
          <p className="mt-3 text-sm text-white/70">
            {day} · 共 <strong className="text-emerald-400">{records.length}</strong> 人 · 仅记录每日首次打卡
          </p>
        </div>
        <form method="get" className="flex flex-wrap items-center gap-2">
          <input
            aria-label="打卡日期" name="date" type="date" max={today}
            key={day} defaultValue={day} required
            className="h-11 rounded-lg border border-white/15 bg-white/5 px-3 text-sm [color-scheme:dark]"
          />
          <button className="h-11 rounded-lg bg-rm-brand px-5 text-sm font-bold text-black">查询</button>
          <a href="/portal/admin/attendance" className="p-2 text-sm text-rm-brand">今天</a>
        </form>
      </div>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-white/5 text-rm-gray">
            <tr>
              <th className="p-3">队员</th>
              <th className="p-3">组别</th>
              <th className="p-3 text-right">北京时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {records.map((item) => (
              <tr key={item.id}>
                <td className="p-3">
                  <span className="font-bold">{item.name}</span>
                  <span className="mt-1 block font-mono text-xs text-rm-gray">{item.id}</span>
                </td>
                <td className="p-3 text-white/75">{item.group}</td>
                <td className="p-3 text-right font-mono text-emerald-400">{beijingTime(item.at)}</td>
              </tr>
            ))}
            {!records.length && (
              <tr><td colSpan={3} className="p-10 text-center text-rm-gray">当天还没有打卡记录</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
