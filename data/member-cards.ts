import "server-only";

// Public fields from the RMUL 2027 badge proofs. Keep written NFC links stable.
export const memberCards = [
  { slug: "xue-xiaochun", name: "薛晓春", focus: "软件" },
  { slug: "huang-lijun", name: "黄丽君", focus: "机械" },
  { slug: "shi-zhen", name: "施震", focus: "算法" },
  { slug: "huang-yuehua", name: "黄跃华", focus: "机械" },
  { slug: "hu-xin", name: "胡鑫", focus: "机械" },
  { slug: "li-jiajing", name: "李嘉璟", focus: "机械" },
  { slug: "zeng-xiangqiang", name: "曾祥强", focus: "软件" },
  { slug: "chen-ziyu", name: "陈子煜", focus: "硬件" },
  { slug: "li-jing", name: "李景", focus: "机械" },
  { slug: "wang-yi", name: "王毅", focus: "机械" },
  { slug: "he-jiatong", name: "和家同", focus: "机械" },
  { slug: "zhong-jie", name: "钟洁", focus: "软件" },
  { slug: "zhang-ziye", name: "张梓叶", focus: "运营" },
  { slug: "zhong-yuhuang", name: "钟昱煌", focus: "机械" },
  { slug: "cai-yuhang", name: "蔡渝杭", focus: "运营" },
  { slug: "wang-jinpeng", name: "王金朋", focus: "机械" },
  { slug: "lai-dongxin", name: "赖东鑫", focus: "机械" },
  { slug: "chen-zeyu", name: "陈泽宇", focus: "软件" },
  { slug: "xiong-sijia", name: "熊思佳", focus: "运营" },
] as const;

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
