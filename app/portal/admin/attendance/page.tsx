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
      <Link href="/portal/admin" className="inline-flex items-center gap-1 text-sm font-semibold text-rm-brand hover:text-white">
        ← 队内后台
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 p-5">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-black text-white md:text-3xl">
            <CalendarCheck className="text-rm-brand" />打卡记录
          </h2>
          <p className="mt-2.5 text-sm text-rm-gray">
            <span className="font-mono text-white">{day}</span> · 共 <strong className="font-mono text-rm-highlight">{records.length}</strong> 人 · 仅记录每日首次打卡
          </p>
        </div>
        <form method="get" className="flex flex-wrap items-center gap-2">
          <input
            aria-label="打卡日期" name="date" type="date" max={today}
            key={day} defaultValue={day} required
            className="h-11 rounded-xl border border-[#d7c4ff]/20 bg-rm-dark/80 px-3 text-sm text-white outline-none [color-scheme:dark] focus:border-rm-brand"
          />
          <button className="h-11 rounded-xl bg-rm-highlight px-5 text-sm font-extrabold text-[#100c1d] transition-colors hover:bg-yellow-200">
            查询
          </button>
          <Link href="/portal/admin/attendance" className="rounded-xl border border-[#d7c4ff]/15 px-3.5 py-2.5 text-sm font-semibold text-rm-brand hover:border-rm-brand/40 hover:text-white">
            今天
          </Link>
        </form>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b border-[#d7c4ff]/15 bg-rm-dark/55 text-rm-gray">
            <tr>
              <th className="px-5 py-3.5 font-semibold">队员</th>
              <th className="px-5 py-3.5 font-semibold">组别</th>
              <th className="px-5 py-3.5 text-right font-semibold">北京时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d7c4ff]/10">
            {records.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-white/[0.03]">
                <td className="px-5 py-3.5">
                  <span className="font-bold text-white">{item.name}</span>
                  <span className="mt-1 block font-mono text-xs text-rm-gray">{item.id}</span>
                </td>
                <td className="px-5 py-3.5 text-[#dfd5f2]">{item.group}</td>
                <td className="px-5 py-3.5 text-right font-mono font-semibold text-emerald-400">{beijingTime(item.at)}</td>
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
