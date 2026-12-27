import { expect, it, vi } from "vitest";
import { kvMode } from "@/lib/kv";
import { checkIn, listAttendance } from "@/lib/attendance";

vi.mock("server-only", () => ({}));

it("keeps each member’s first tap until midnight in Beijing", async () => {
  expect(kvMode).toBe("memory");
  const member = { id: "100001", name: "队员甲", group: "电控组" };
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date("2026-12-31T15:59:58Z"));
    const first = await checkIn(member);
    expect(first).toMatchObject({ date: "2026-12-31", time: "23:59:58", duplicate: false });
    vi.advanceTimersByTime(1000);
    expect(await checkIn(member)).toEqual({ ...first, duplicate: true });
    await checkIn({ ...member, id: "100002", name: "队员乙" });
    expect(await listAttendance(first.date)).toHaveLength(2);

    vi.advanceTimersByTime(1000);
    expect(await checkIn(member)).toMatchObject({
      date: "2027-01-01", time: "00:00:00", duplicate: false,
    });
    expect(await listAttendance("2027-01-01")).toHaveLength(1);
  } finally {
    vi.useRealTimers();
  }
});
