import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#100c1d",
};
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";
import "./site.css";

const geistSans = localFont({
  src: "../public/fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../public/fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yz-control.top"),
  title: {
    default: "YZ CONTROL · 豫章师范学院 RoboMaster 战队",
    template: "%s · YZ Control",
  },
  description:
    "豫章师范学院 YZ CONTROL 战队官网。了解 2027 新步兵与重装的研发方向，查看 2026 赛场实拍、机械与电控训练路线，报名加入战队。",
  keywords: ["RoboMaster", "3v3", "步兵对抗赛", "YZ Control", "机器人", "战队", "招新", "豫章师范学院"],
  icons: { icon: "/key/crest.svg" },
  openGraph: {
    title: "YZ Control | 豫章师范学院 RoboMaster 战队",
    description:
      "机械组与电控组协作，从结构设计、电机控制到视觉自瞄，把机器人送上赛场。",
    url: "/",
    siteName: "YZ Control",
    locale: "zh_CN",
    images: [
      {
        url: "/images/gallery/gallery-10.jpg",
        width: 1600,
        height: 1067,
        alt: "YZ Control RoboMaster 战队",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YZ Control | 豫章师范学院 RoboMaster 战队",
    description: "用代码与工程实践打造能上场的 RoboMaster 机器人。",
    images: ["/images/gallery/gallery-10.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="zh-CN"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteChrome><Navbar /></SiteChrome>
        <div className="flex-1">{children}</div>
        <SiteChrome><Footer /></SiteChrome>
      </body>
    </html>
  );
}
