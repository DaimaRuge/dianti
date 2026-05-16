export type ElevatorStatus = 
  | "idle"
  | "door_opening"
  | "door_open"
  | "door_closing"
  | "moving_up"
  | "moving_down"
  | "emergency";

export interface ElevatorState {
  currentFloor: number;
  targetFloor: number | null;
  status: ElevatorStatus;
}

export const FLOOR_DATA = [
  { id: 1, name: "1F", theme: "大厅", description: "欢迎回家" },
  { id: 2, name: "2F", theme: "玩具屋", description: "玩具、小汽车、积木" },
  { id: 3, name: "3F", theme: "图书馆", description: "绘本、故事" },
  { id: 4, name: "4F", theme: "小狗乐园", description: "小狗、草地" },
  { id: 5, name: "5F", theme: "星空屋", description: "星星、月亮" },
  { id: 6, name: "6F", theme: "屋顶花园", description: "花朵、太阳、风车" },
];

export const SAFETY_TIPS = [
  "不要在电梯里跳哦。",
  "不要把小手放在电梯门边。",
  "不要用手扒电梯门。",
  "不要乱按警铃。",
  "遇到紧急情况，要找大人帮忙。",
  "先下后上，排队乘梯。",
];
