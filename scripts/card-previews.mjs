// Run separately from next start so that the image optimizer never needs to load SVG input.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { memberCards, directions } from "../data/member-roster.mjs";

const letters = JSON.parse(await readFile("app/key/letters.json", "utf8"));
const art = JSON.parse(await readFile("app/card/artwork.json", "utf8"));
const folder = "public/cards/previews";
const lilac = "#c4a6ff";
const yellow = "#ffe454";

function print(d, fill) {
  return h("path", { d, fill, fillRule: "evenodd" });
}

function preview(engraving, direction) {
  return new ImageResponse(
    h("div", { style: {
      width: "100%", height: "100%", display: "flex", alignItems: "center",
      backgroundColor: "#100c1d", backgroundImage: "radial-gradient(ellipse at 80% 50%, #6f44b8, transparent 55%)",
      color: "#fff", padding: "0 68px", justifyContent: "space-between",
    } },
      h("div", { style: { display: "flex", flexDirection: "column", width: 630 } },
        h("svg", { width: 414, height: 38, viewBox: "0 0 44 3.4" },
          print(letters.yz, lilac), print(letters.control, "#fff")),
        h("div", { style: { color: lilac, fontSize: 23, letterSpacing: 5, marginTop: 70, marginBottom: 20 } },
          "RMUL 2027 / MEMBER CARD"),
        h("svg", { width: 620, height: 140, viewBox: "19.8 74 34.2 7.8" }, print(engraving, "#fff")),
        h("div", { style: {
          display: "flex", justifyContent: "space-between", marginTop: 42, paddingTop: 24,
          borderTop: "1px solid #ffffff44", letterSpacing: 3, fontSize: 22,
        } }, h("span", { style: { color: yellow } }, direction), h("span", {}, "YZ-CONTROL.TOP"))),
      h("svg", { width: 346, height: 508, viewBox: "0 0 58 85", style: { transform: "rotate(-8deg)" } },
        h("path", { d: art.face, fill: "#171425", stroke: lilac, strokeWidth: .28, fillRule: "evenodd" }),
        h("path", { d: art.coil, fill: "none", stroke: lilac, strokeWidth: .17, opacity: .55 }),
        print(art.silk, "#fff"), print(art.copper, "#ffbd88"), print(engraving, "#fff"),
        h("rect", { x: 24, y: 16, width: 5.3, height: 5.3, rx: .65, fill: "#0d0918" }))
    ), { width: 1200, height: 630 }
  );
}

await mkdir(folder, { recursive: true });
for (const { slug, focus } of memberCards) {
  const file = await readFile(`public/cards/names/${slug}.svg`, "utf8");
  const engraving = file.match(/ d="([^"]+)"/)?.[1];
  if (!engraving || !directions[focus]) throw new Error(`Missing card artwork or direction for ${slug}`);
  const result = preview(engraving, directions[focus]);
  await writeFile(`${folder}/${slug}.png`, new Uint8Array(await result.arrayBuffer()));
}
console.log(`Rendered ${memberCards.length} member previews`);
