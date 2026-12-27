export interface Robot {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  specs: { label: string; value: string }[];
  tags: string[];
  images: string[];
}

export const robots: Robot[] = [
  {
    id: "hero",
    name: "Hero",
    nameCn: "英雄机器人",
    description:
      "在 3v3 赛场上，英雄负责远距离打击。双轴云台稳定瞄准，42 毫米大弹丸是它的标志。",
    specs: [
      { label: "弹丸类型", value: "42mm 大弹丸" },
      { label: "云台响应", value: "1 kHz INS" },
      { label: "底盘电机", value: "4×M3508" },
      { label: "云台电机", value: "2×GM6020" },
      { label: "控制周期", value: "50 Hz / 200 Hz" },
      { label: "MCU", value: "STM32F407" },
    ],
    tags: ["STM32F407", "FreeRTOS", "大弹丸", "CAN", "BMI088", "EKF"],
    images: [
      "/images/robots/hero-1.png",
      "/images/robots/hero-2.png",
      "/images/robots/hero-3.png",
      "/images/robots/hero-4.png",
    ],
  },
  {
    id: "infantry",
    name: "Infantry",
    nameCn: "步兵机器人",
    description:
      "四个全向轮让步兵可以横移、急转。即使底盘在高速旋转，云台也要稳稳跟住目标。",
    specs: [
      { label: "最大平移速度", value: "~2.0 m/s" },
      { label: "云台响应", value: "1 kHz INS" },
      { label: "底盘电机", value: "4×M3508" },
      { label: "云台电机", value: "2×GM6020" },
      { label: "控制周期", value: "50 Hz / 200 Hz" },
      { label: "MCU", value: "STM32F407" },
    ],
    tags: ["STM32F407", "FreeRTOS", "PID", "CAN", "BMI088", "EKF"],
    images: [
      "/images/robots/infantry-1.png",
      "/images/robots/infantry-2.png",
      "/images/robots/infantry-3.png",
      "/images/robots/infantry-4.png",
    ],
  },
  {
    id: "sentry",
    name: "Sentry",
    nameCn: "哨兵机器人",
    description:
      "哨兵靠传感器观察赛场，自己规划路线、识别目标，在无人遥控时守住基地。",
    specs: [
      { label: "巡逻速度", value: "~2 m/s" },
      { label: "追踪精度", value: "±2°" },
      { label: "自主决策", value: "导航与策略" },
      { label: "底盘电机", value: "4×M3508" },
    ],
    tags: ["路径规划", "TensorRT", "自动巡逻", "目标追踪"],
    images: [
      "/images/robots/sentry-1.png",
      "/images/robots/sentry-2.png",
      "/images/robots/sentry-3.png",
      "/images/robots/sentry-4.png",
    ],
  },
];
