import { NextRequest, NextResponse } from "next/server";
import { currentApiUser } from "@/lib/api-auth";
import { apiServerError } from "@/lib/api-response";
import { checkIn } from "@/lib/attendance";
import { rejectCrossOriginMutation } from "@/lib/csrf";

export async function POST(req: NextRequest) {
  try {
    const csrf = rejectCrossOriginMutation(req);
    if (csrf) return csrf;

    const code = process.env.NFC_CHECKIN_CODE?.trim();
    if (!code) {
      return NextResponse.json({ ok: false, error: "打卡牌尚未配置，请联系管理员" }, { status: 503 });
    }
    const body = await req.json().catch(() => null);
    if (body?.code !== code) {
      return NextResponse.json({ ok: false, error: "打卡链接无效，请重新碰卡" }, { status: 400 });
    }

    const auth = await currentApiUser();
    if (!auth.ok) return auth.response;
    if (auth.user.mustChangePassword) {
      return NextResponse.json(
        { ok: false, code: "PASSWORD_REQUIRED", error: "请先修改初始密码" },
        { status: 403 }
      );
    }

    return NextResponse.json({ ok: true, data: await checkIn(auth.user) });
  } catch (err) {
    return apiServerError(err, "check-in failed", "暂时无法确认打卡结果，请重试");
  }
}
