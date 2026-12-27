import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div>
          <Link href="/" prefetch={false} aria-label="YZ Control 首页"><Brand /></Link>
          <p>© {new Date().getFullYear()} 豫章师范学院 RoboMaster 战队</p>
        </div>
        <nav aria-label="页脚导航">
          <Link href="/about#gallery" prefetch={false}>战队相册</Link>
          <Link href="/key" prefetch={false}>队徽钥匙扣</Link>
          <Link href="/teams" prefetch={false}>联盟赛名单</Link>
          <a href="https://www.robomaster.com/zh-CN" target="_blank" rel="noopener noreferrer">
            RoboMaster 官网 <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
