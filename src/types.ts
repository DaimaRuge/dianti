export type ElevatorStatus = 
  | "idle"
  | "door_opening"
  | "door_open"
  | "door_closing"
  | "moving_up"
  | "moving_down"
  | "emergency";

export type ThemeType = "mall" | "school" | "zoo" | "space" | "ocean" | "forest" | "home";

export type ContentType = "story" | "learning" | "game" | "explore";

export interface FloorData {
  id: number;
  name: string;
  theme: ThemeType;
  themeName: string;
  description: string;
  contentType: ContentType;
  contentTitle?: string;
  learningGoal?: string;
  arrivalVoice?: string;
  isLocked?: boolean;
  icon: string;
}

export interface ElevatorState {
  currentFloor: number;
  targetFloor: number | null;
  status: ElevatorStatus;
}

export interface ElevatorSkin {
  id: string;
  name: string;
  doorStyle: string;
  buttonStyle: string;
  displayStyle: string;
  musicTheme: string;
  voicePack: string;
  isPremium: boolean;
  icon: string;
}

export interface ChildProfile {
  name: string;
  avatar: string;
  stars: number;
  stickers: string[];
  visitedFloors: number[];
}

// 基础楼层数据（免费版 1-3 层，完整版 4-6 层需解锁）
export const BASE_FLOOR_DATA: FloorData[] = [
  { 
    id: 1, 
    name: "1F", 
    theme: "mall", 
    themeName: "商场大厅",
    description: "欢迎来到商场！",
    contentType: "explore",
    contentTitle: "认识商店",
    arrivalVoice: "一楼商场大厅到了，我们去看看有什么商店吧！",
    isLocked: false,
    icon: "🏬"
  },
  { 
    id: 2, 
    name: "2F", 
    theme: "school", 
    themeName: "学校",
    description: "学校到了，一起学习吧！",
    contentType: "learning",
    contentTitle: "认识颜色",
    learningGoal: "学习红色、蓝色、黄色",
    arrivalVoice: "二楼学校到了，今天我们学习颜色吧！",
    isLocked: false,
    icon: "🏫"
  },
  { 
    id: 3, 
    name: "3F", 
    theme: "zoo", 
    themeName: "动物园",
    description: "好多可爱的动物！",
    contentType: "story",
    contentTitle: "小狗找朋友",
    learningGoal: "学会分享和友爱",
    arrivalVoice: "三楼动物园到了，小狗正在等你呢！",
    isLocked: false,
    icon: "🦁"
  },
  { 
    id: 4, 
    name: "4F", 
    theme: "space", 
    themeName: "太空站",
    description: "探索神秘的宇宙！",
    contentType: "explore",
    contentTitle: "认识星球",
    learningGoal: "了解地球、月球、火星",
    arrivalVoice: "四楼太空站到了，我们去看看星星吧！",
    isLocked: true,
    icon: "🚀"
  },
  { 
    id: 5, 
    name: "5F", 
    theme: "ocean", 
    themeName: "海洋世界",
    description: "潜入深海探险！",
    contentType: "learning",
    contentTitle: "海洋动物",
    learningGoal: "认识海豚、鲸鱼、章鱼",
    arrivalVoice: "五楼海洋世界到了，小鱼们在等你呢！",
    isLocked: true,
    icon: "🐬"
  },
  { 
    id: 6, 
    name: "6F", 
    theme: "forest", 
    themeName: "森林秘境",
    description: "美丽的自然风光！",
    contentType: "explore",
    contentTitle: "森林朋友",
    learningGoal: "认识树木和小动物",
    arrivalVoice: "六楼森林秘境到了，小鸟在唱歌呢！",
    isLocked: true,
    icon: "🌲"
  },
];

// 电梯皮肤配置
export const ELEVATOR_SKINS: ElevatorSkin[] = [
  {
    id: "default",
    name: "经典电梯",
    doorStyle: "metal",
    buttonStyle: "round",
    displayStyle: "led",
    musicTheme: "soft",
    voicePack: "friendly",
    isPremium: false,
    icon: "🛗"
  },
  {
    id: "space",
    name: "太空电梯",
    doorStyle: "rocket",
    buttonStyle: "glow",
    displayStyle: "hologram",
    musicTheme: "space",
    voicePack: "robot",
    isPremium: true,
    icon: "🚀"
  },
  {
    id: "castle",
    name: "城堡电梯",
    doorStyle: "wood",
    buttonStyle: "fancy",
    displayStyle: "magic",
    musicTheme: "fantasy",
    voicePack: "princess",
    isPremium: true,
    icon: "🏰"
  },
  {
    id: "ocean",
    name: "海洋电梯",
    doorStyle: "glass",
    buttonStyle: "bubble",
    displayStyle: "aqua",
    musicTheme: "ocean",
    voicePack: "dolphin",
    isPremium: true,
    icon: "🌊"
  },
];

export const SAFETY_TIPS = [
  "不要在电梯里跳哦。",
  "不要把小手放在电梯门边。",
  "不要用手扒电梯门。",
  "不要乱按警铃。",
  "遇到紧急情况，要找大人帮忙。",
  "先下后上，排队乘梯。",
  "电梯超载时，要等下一趟哦。",
  "电梯门快关时，不要冲进去。",
];

// 主题世界内容
export const THEME_CONTENTS: Record<ThemeType, { title: string; activities: string[]; emoji: string }> = {
  mall: {
    title: "商场探险",
    activities: ["认识商店", "学习排队", "购物礼仪"],
    emoji: "🏬"
  },
  school: {
    title: "快乐学校",
    activities: ["认识颜色", "学习数字", "英语启蒙"],
    emoji: "🏫"
  },
  zoo: {
    title: "奇妙动物园",
    activities: ["动物认知", "保护动物", "观察任务"],
    emoji: "🦁"
  },
  space: {
    title: "太空探索",
    activities: ["认识星球", "火箭知识", "宇航员生活"],
    emoji: "🚀"
  },
  ocean: {
    title: "海洋世界",
    activities: ["海洋动物", "环保知识", "潜水探险"],
    emoji: "🐬"
  },
  forest: {
    title: "森林秘境",
    activities: ["植物认知", "小动物家", "自然保护"],
    emoji: "🌲"
  },
  home: {
    title: "温馨家园",
    activities: ["家庭角色", "生活习惯", "安全教育"],
    emoji: "🏠"
  },
};

// 会员权益说明
export const MEMBERSHIP_FEATURES = [
  { icon: "🎨", title: "电梯 DIY", desc: "自定义电梯皮肤和按钮" },
  { icon: "🏢", title: "更多楼层", desc: "解锁 9/12/24/99 层大楼" },
  { icon: "📅", title: "每日主题", desc: "365 天不重复的探索内容" },
  { icon: "🎵", title: "个性语音", desc: "自定义报站和背景音乐" },
  { icon: "📚", title: "AI 故事", desc: "智能生成专属故事" },
  { icon: "👶", title: "昵称播报", desc: "电梯会叫宝宝名字" },
  { icon: "🔒", title: "无广告", desc: "纯净游戏体验" },
  { icon: "📊", title: "学习报告", desc: "查看孩子成长记录" },
];
