import { Suspense } from "react";
import { Nfc } from "lucide-react";
import CheckIn from "./CheckIn";

export const metadata = {
  title: "战队打卡",
  robots: { index: false, follow: false },
};

export default function NfcPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pb-12 pt-28">
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute top-1/4 size-80 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="relative w-full max-w-md">
        <h1 className="mb-6 flex items-center justify-center gap-2 text-sm font-bold tracking-widest text-rm-brand">
          <Nfc className="size-5 text-rm-highlight" /> YZ CONTROL · 战队打卡
        </h1>
        <Suspense fallback={<p className="text-center">正在加载…</p>}>
          <CheckIn />
        </Suspense>
      </div>
    </main>
  );
}
