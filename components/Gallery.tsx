import MediaViewer from "./MediaViewer";

const galleryItems = [
  { id: 1, src: "/images/gallery/gallery-01.jpg", label: "三机合影" },
  { id: 2, src: "/images/gallery/gallery-02.jpg", label: "3v3 对抗赛" },
  { id: 3, src: "/images/gallery/gallery-03.jpg", label: "赛场观战" },
  { id: 4, src: "/images/gallery/gallery-04.jpg", label: "赛场实况" },
  { id: 5, src: "/images/gallery/gallery-05.jpg", label: "三机协同" },
  { id: 6, src: "/images/gallery/gallery-06.jpg", label: "颁奖合影" },
  { id: 7, src: "/images/gallery/gallery-07.jpg", label: "国赛领奖" },
  { id: 8, src: "/images/gallery/gallery-08.jpg", label: "对抗瞬间" },
  { id: 9, src: "/images/gallery/gallery-09.jpg", label: "哨兵特写" },
  { id: 10, src: "/images/gallery/gallery-10.jpg", label: "国赛大合影" },
  { id: 11, src: "/images/gallery/gallery-11.jpg", label: "遥控操作" },
  { id: 12, src: "/images/gallery/gallery-12.jpg", label: "RM 精神" },
  { id: 13, src: "/images/gallery/gallery-13.jpg", label: "团队时刻" },
  { id: 14, src: "/images/gallery/gallery-14.jpg", label: "热血瞬间" },
  { id: 15, src: "/images/gallery/gallery-15.jpg", label: "队徽" },
  { id: 16, src: "/images/gallery/gallery-16.jpg", label: "IP 形象" },
  { id: 17, src: "/images/gallery/gallery-17.jpg", label: "队徽" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="site-width site-section">
      <div className="site-section-head">
        <div>
          <p className="site-kicker">Gallery / 2026 实拍</p>
          <h2 className="site-title">战队影像</h2>
        </div>
        <span className="font-mono text-sm text-rm-gray">{galleryItems.length} 张照片</span>
      </div>
      <MediaViewer items={galleryItems} />
    </section>
  );
}
