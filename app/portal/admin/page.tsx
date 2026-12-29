import Link from "next/link";
import { BookOpen, CalendarCheck, ClipboardList, MessageSquare, Users } from "lucide-react";
import AdminResourceCreator from "@/components/AdminResourceCreator";
import AdminResourceManager from "@/components/AdminResourceManager";
import AdminUserCreator from "@/components/AdminUserCreator";
import { listUsers } from "@/lib/auth";
import { listResources } from "@/lib/resources";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "队内后台",
};

export const dynamic = "force-dynamic";

export default async function PortalAdminPage() {
  const currentUser = await requireAdmin();
  const users = await listUsers();
  const resources = await listResources();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-rm-brand">
            Admin Console
          </p>
          <h2 className="text-3xl font-black text-white md:text-5xl">队内后台</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-rm-gray">
            管理队员账号和资料，查看打卡、报名和留言记录。
          </p>
        </div>
      </div>

      <div className="grid gap-3.5 md:grid-cols-3 lg:grid-cols-5">
        <Link
          href="/portal/admin/attendance"
          prefetch={false}
          className="rounded-2xl border border-rm-highlight/35 bg-rm-highlight/10 p-5 text-rm-highlight transition-all hover:-translate-y-0.5 hover:bg-rm-highlight/15"
        >
          <CalendarCheck className="mb-3 h-5 w-5" />
          <div className="font-black">打卡记录</div>
          <div className="mt-1 text-xs text-rm-highlight/90">按日期查全队首次打卡时间</div>
        </Link>
        <a
          href="#accounts"
          className="rounded-2xl border border-rm-brand/30 bg-rm-brand/10 p-5 text-rm-brand transition-all hover:-translate-y-0.5 hover:bg-rm-brand/15"
        >
          <Users className="mb-3 h-5 w-5" />
          <div className="font-black text-white">账号管理</div>
          <div className="mt-1 text-xs text-rm-gray">创建、停用、重置密码</div>
        </a>
        <a
          href="#resources"
          className="rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 p-5 text-white transition-all hover:-translate-y-0.5 hover:border-rm-brand/40 hover:bg-rm-brand/10"
        >
          <BookOpen className="mb-3 h-5 w-5 text-rm-brand" />
          <div className="font-black">资料维护</div>
          <div className="mt-1 text-xs text-rm-gray">训练、项目、规范链接</div>
        </a>
        <Link
          href="/portal/admin/recruit"
          className="rounded-2xl border border-rm-brand/30 bg-rm-brand/10 p-5 text-rm-brand transition-all hover:-translate-y-0.5 hover:bg-rm-brand/15"
        >
          <ClipboardList className="mb-3 h-5 w-5" />
          <div className="font-black text-white">报名记录</div>
          <div className="mt-1 text-xs text-rm-gray">查看和导出报名名单</div>
        </Link>
        <Link
          href="/portal/admin/wall"
          className="rounded-2xl border border-rm-brand/30 bg-rm-brand/10 p-5 text-rm-brand transition-all hover:-translate-y-0.5 hover:bg-rm-brand/15"
        >
          <MessageSquare className="mb-3 h-5 w-5" />
          <div className="font-black text-white">留言管理</div>
          <div className="mt-1 text-xs text-rm-gray">审核、删除留言内容</div>
        </Link>
      </div>

      <AdminUserCreator initialUsers={users} currentUserId={currentUser.id} />
      <section id="resources" className="space-y-5">
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#d7c4ff]/15 bg-[#1b152f]/70 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rm-brand/30 bg-rm-brand/10 text-rm-brand">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">资料维护</h3>
            <p className="mt-1 text-sm text-rm-gray">
              维护队员资料库里的链接、分类和难度标签。
            </p>
          </div>
        </div>
        <AdminResourceCreator />
        <AdminResourceManager initialResources={resources} />
      </section>
    </div>
  );
}
