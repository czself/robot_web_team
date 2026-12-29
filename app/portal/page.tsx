import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  ClipboardList,
  KeyRound,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import PasswordChangeForm from "@/components/PasswordChangeForm";
import { beijingTime, getAttendance } from "@/lib/attendance";
import { requireUser } from "@/lib/session";
import { listResources } from "@/lib/resources";

export const dynamic = "force-dynamic";

const primaryModules = [
  {
    title: "资料库",
    desc: "训练路线、项目链接、规范和复盘资料统一从这里找。",
    href: "/portal/docs",
    icon: BookOpen,
  },
  {
    adminOnly: true,
    title: "报名记录",
    desc: "查看招新报名名单，按姓名、组别、电话快速搜索。",
    href: "/portal/admin/recruit",
    icon: ClipboardList,
  },
  {
    adminOnly: true,
    title: "留言管理",
    desc: "查看留言墙内容，处理待审核或不合适的留言。",
    href: "/portal/admin/wall",
    icon: MessageSquare,
  },
];

export default async function PortalPage() {
  const user = await requireUser();

  if (user.mustChangePassword) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-rm-brand/30 bg-rm-brand/10 p-6 md:p-8">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-rm-brand">
            Security Required
          </p>
          <h2 className="text-3xl font-black text-white md:text-5xl">
            请先设置你自己的密码
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-rm-gray">
            当前使用的是管理员分配的初始密码。修改完成后，所有旧会话都会失效，再重新登录即可进入资料库。
          </p>
        </section>
        <PasswordChangeForm />
      </div>
    );
  }

  const [resources, attendance] = await Promise.all([listResources(), getAttendance(user.id)]);
  const categoryCount = new Set(resources.map((r) => r.category)).size;
  const levelCount = new Set(resources.map((r) => r.level)).size;

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-[#d7c4ff]/20 bg-[#1b152f]/80 p-6 shadow-[0_18px_40px_rgba(5,3,14,0.34)] md:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
        <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-rm-brand">
          Team Workspace
        </p>
        <div className="relative grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
              队员工作台
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d7c4ff]/15 bg-rm-dark/65 px-3.5 py-1.5 text-sm text-white/85">
              <Clock3 className={`size-4 shrink-0 ${attendance ? "text-emerald-400" : "text-rm-brand"}`} />
              {attendance
                ? `今日已打卡 · ${beijingTime(attendance.at)}（北京时间）`
                : "今日还未打卡，手机靠近战队 NFC 打卡牌即可打卡。"}
            </p>
          </div>
          {user.role === "admin" && (
            <Link
              href="/portal/admin"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-rm-highlight/40 bg-rm-highlight/12 px-5 text-sm font-bold text-rm-highlight transition-all hover:bg-rm-highlight hover:text-[#100c1d]"
            >
              <ShieldCheck className="h-4 w-4" />
              进入后台管理
            </Link>
          )}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65 p-5">
          <div className="font-mono text-3xl font-black text-white">{resources.length}</div>
          <div className="mt-1 text-sm text-rm-gray">资料条目</div>
        </div>
        <div className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65 p-5">
          <div className="font-mono text-3xl font-black text-rm-highlight">{categoryCount}</div>
          <div className="mt-1 text-sm text-rm-gray">资料分类</div>
        </div>
        <div className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65 p-5">
          <div className="font-mono text-3xl font-black text-rm-brand">{levelCount}</div>
          <div className="mt-1 text-sm text-rm-gray">资料等级</div>
        </div>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-black text-white">常用入口</h3>
          <div className="text-xs text-rm-gray">按使用频率排序</div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {primaryModules
            .filter(item => !item.adminOnly || user.role === "admin")
            .map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/65 p-6 transition-all hover:-translate-y-0.5 hover:border-rm-brand/45 hover:bg-[#241c3e]/80"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-rm-brand/30 bg-rm-brand/10 text-rm-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-black text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-rm-gray">{item.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-rm-brand transition-transform group-hover:translate-x-1 group-hover:text-rm-highlight">
                    打开 <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-rm-brand" />
          <h3 className="text-lg font-black text-white">个人设置</h3>
        </div>
        <PasswordChangeForm />
      </section>
    </div>
  );
}
