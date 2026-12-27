// Curves are combined into one path per layer so the decoration stays static after entry.
function contours(variant: "orbit" | "wave", count: number) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const n = (v: number) => Math.round(v);
    if (variant === "wave") {
      return `M-10 ${n(532 - t * 208)} C188 ${n(142 - t * 116)} 240 ${n(218 + t * 381)} 421 391 C626 218 683 ${n(520 - t * 182)} 892 ${n(340 - t * 194)} C1040 ${n(213 - t * 195)} 1122 ${n(178 + t * 322)} 1210 308`;
    }
    const angle = Number((-34 + 27 * t).toFixed(2));
    const rx = Number((405 - 48 * t).toFixed(2));
    const ry = Number((89 + 145 * t).toFixed(2));
    const x = Number(((rx + .08) * Math.cos(angle * Math.PI / 180)).toFixed(2));
    const y = Number(((rx + .08) * Math.sin(angle * Math.PI / 180)).toFixed(2));
    return `M${600 - x} ${344 - y}a${rx} ${ry} ${angle} 1 1 ${2 * x} ${2 * y}a${rx} ${ry} ${angle} 1 1 ${-2 * x} ${-2 * y}`;
  }).join("");
}

export default function SignalArt({ variant, className }: {
  variant: "wave" | "orbit";
  className: string;
}) {
  const id = `signal-${variant}`;
  return (
    <svg className={className} viewBox="0 0 1200 688" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2=".1">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".26" stopColor="currentColor" stopOpacity=".85" />
          <stop offset=".51" stopColor="currentColor" stopOpacity=".22" />
          <stop offset=".78" stopColor="currentColor" stopOpacity=".94" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path stroke={`url(#${id})`} strokeWidth="1" d={contours(variant, 32)} />
      <path stroke={`url(#${id})`} strokeWidth="1.9" d={contours(variant, 3)} />
    </svg>
  );
}
