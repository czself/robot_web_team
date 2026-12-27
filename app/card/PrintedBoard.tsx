import Image from "next/image";
import art from "./artwork.json";
import styles from "./card.module.css";

// Shared copper and screen print, with the individual lettering from each Gerber.
export default function PrintedBoard({ slug }: { slug: string }) {
  return (
    <>
      <svg viewBox="0 0 58 85" fillRule="evenodd" aria-hidden>
        <defs>
          <linearGradient id="graphite" x1="0" y1="0" x2=".85" y2="1">
            <stop stopColor="#44464b" />
            <stop offset=".27" stopColor="#202226" />
            <stop offset=".72" stopColor="#0c0e12" />
            <stop offset="1" stopColor="#24262b" />
          </linearGradient>
          <linearGradient id="foil" x1="0" y1="0" x2=".75" y2="1">
            <stop stopColor="#a25e38" />
            <stop offset=".4" stopColor="#ffc198" />
            <stop offset=".58" stopColor="#ffe4c7" />
            <stop offset=".67" stopColor="#ea9e66" />
            <stop offset="1" stopColor="#99502e" />
          </linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#4a3324" />
            <stop offset=".3" stopColor="#d29c61" />
            <stop offset=".7" stopColor="#5a3418" />
            <stop offset="1" stopColor="#d89966" />
          </linearGradient>
          <radialGradient id="chip" cx=".3" cy=".32" r=".85">
            <stop stopColor="#393a3e" />
            <stop offset=".83" stopColor="#08090b" />
          </radialGradient>
          <pattern id="grain" width=".42" height=".42" patternUnits="userSpaceOnUse">
            <circle cx=".12" cy=".12" r=".08" fill="#fff" opacity=".12" />
          </pattern>
        </defs>
        <path d={art.face} transform="translate(0 .8)" fill="url(#edge)" />
        <path d={art.face} fill="url(#graphite)" stroke="#ffffff66" strokeWidth=".12" />
        <path d={art.face} fill="url(#grain)" />
        <path d={art.traces} fill="#ffffff25" />
        <path d={art.coil} className={styles.coil} pathLength="1" fill="none" strokeWidth=".28" />
        <path d={art.copper} fill="url(#foil)" />
        <path d={art.silk} fill="#fffdf7" />
        <rect x="24.09" y="16.16" width="5.2" height="5.2" rx=".65" fill="#331f15" />
        <rect x="24.5" y="16.57" width="4.38" height="4.38" rx=".55" fill="url(#chip)" stroke="#101010" strokeWidth=".24" />
      </svg>
      <Image src={`/cards/names/${slug}.svg`} alt="" width={580} height={850} draggable={false} unoptimized preload />
    </>
  );
}
