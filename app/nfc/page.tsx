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
      <div className="pointer-events-none absolute top-1/4 size-80 rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 size-64 rounded-full bg-rm-highlight/10 blur-[120px]" />
      <div className="relative w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <h1 className="inline-flex items-center gap-2 rounded-full border border-[#d7c4ff]/20 bg-[#1b152f]/80 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.18em] text-rm-brand backdrop-blur">
            <Nfc className="size-4 text-rm-highlight" /> YZ CONTROL · 战队打卡
          </h1>
        </div>
        <Suspense fallback={
          <div className="rounded-2xl border border-[#d7c4ff]/20 bg-[#1b152f]/85 px-6 py-12 text-center text-sm text-rm-gray">
            正在加载…
          </div>
        }>
          <CheckIn />
        </Suspense>
      </div>
    </main>
  );
}
