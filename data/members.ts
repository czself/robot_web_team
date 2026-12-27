import { RECRUIT_GROUP_LABELS, type RecruitDirectionKey } from "@/data/team-directions";

export const teamGroups = [
  {
    id: "mechanical",
    name: RECRUIT_GROUP_LABELS.mechanical,
    nameEn: "Mechanical",
    summary: "机械设计 · 加工装配",
    description: "从画出第一个零件到装起整台车，设计底盘、云台和发射机构，带着实车验证每次改动。",
    skills: ["SolidWorks", "3D 打印", "CNC", "碳纤维", "结构优化"],
  },
  {
    id: "electrical",
    name: RECRUIT_GROUP_LABELS.electrical,
    nameEn: "Electrical Control",
    summary: "嵌入式 · 视觉 · 控制",
    description: "从让电机转起来开始，编写控制程序、调试传感器，把视觉识别和自瞄算法装上车。",
    skills: ["STM32", "FreeRTOS", "CAN", "PID", "OpenCV", "YOLO"],
  },
] as const;

export const applyLink = (id: RecruitDirectionKey) => `/recruit?group=${id}#form`;
