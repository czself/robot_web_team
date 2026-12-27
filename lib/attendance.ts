import "server-only";

import type { PublicTeamUser } from "@/lib/auth";
import { kv } from "@/lib/kv";

const timeZone = "Asia/Shanghai";
const dateFormat = new Intl.DateTimeFormat("sv-SE", { timeZone });
const timeFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone, hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

type Member = Pick<PublicTeamUser, "id" | "name" | "group">;
type Attendance = Member & { at: number };

export const beijingDate = (at = Date.now()) => dateFormat.format(at);
export const beijingTime = (at: number) => timeFormat.format(at);
const dayKey = (date: string) => `team:attendance:${date}`;

export function validDay(date: unknown): date is string {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = Date.parse(date);
  return Number.isFinite(day) && beijingDate(day) === date;
}

export function getAttendance(userId: string, date = beijingDate()) {
  return kv.hget<Attendance>(dayKey(date), userId);
}

export async function checkIn({ id, name, group }: Member) {
  const at = Date.now();
  const date = beijingDate(at);
  // One atomic insertion also makes the record visible to the daily report.
  const created = await kv.hsetnx(dayKey(date), id, { id, name, group, at });
  const first = created ? at : (await getAttendance(id, date))?.at;
  if (first == null) throw new Error("无法确认首次打卡时间");
  return { name, group, date, time: beijingTime(first), duplicate: !created };
}

export async function listAttendance(date: string) {
  const records = await kv.hgetall<Attendance>(dayKey(date));
  return Object.values(records ?? {}).sort((a, b) => a.at - b.at);
}
