import { cardSlugs, findCard } from "@/data/member-cards";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = cardSlugs;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const member = findCard((await params).slug);
  if (!member) return new Response(null, { status: 404 });

  const { name, focus, url, slug } = member;
  const contact = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${name[0]};${name.slice(1)};;;`,
    `FN:${name}`,
    "ORG:豫章师范学院;YZ CONTROL",
    `TITLE:${focus}方向 · RoboMaster 战队`,
    `URL:${url}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return new Response(contact, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="yz-${slug}.vcf"; filename*=UTF-8''${encodeURIComponent(name)}.vcf`,
      "X-Robots-Tag": "noindex",
    },
  });
}
