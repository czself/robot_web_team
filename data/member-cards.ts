import "server-only";
import { memberCards } from "./member-roster.mjs";

export function cardSlugs() {
  return memberCards.map(({ slug }) => ({ slug }));
}

export function findCard(slug: string) {
  const member = memberCards.find((entry) => entry.slug === slug);
  if (!member) return null;
  return {
    ...member,
    pinyin: slug.replaceAll("-", " ").toUpperCase(),
    url: `https://yz-control.top/card/${slug}`,
  };
}
