import Wall from "@/components/Wall";
import styles from "./wall.module.css";

export const metadata = {
  title: "留言墙",
  description: "给豫章师范学院 YZ Control 战队留言，点赞和回复赛场伙伴。",
};

export default function WallPage() {
  return (
    <main className="site-main">
      <div className={`site-width site-section ${styles.layout}`}>
        <header className={styles.stickyHead}>
          <p className="site-kicker">Message wall</p>
          <h1 className="site-title">留言墙</h1>
          <p className="site-copy">聊聊你在赛场上看到的机器人，或给队员留一句加油。留言和回复在审核后公开。</p>
          <div className={styles.noteBox}>
            <span>审核说明</span>
            <p>新留言提交后进入队内审核队列，通过后会立即展示在留言墙上。</p>
          </div>
        </header>
        <Wall />
      </div>
    </main>
  );
}
