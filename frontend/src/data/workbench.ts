import type { FeatureItem, KpiItem, OperationRecord, Dm, Script, Schedule, DmResponse } from "../types";

export const localDms: Dm[] = [
  {
    id: 1,
    name: "老张",
    phone: "13800138001",
    avatarUrl: null,
    status: "active",
    availability: [
      { id: 1, dmId: 1, dayOfWeek: 1, startTime: "14:00", endTime: "22:00" },
      { id: 2, dmId: 1, dayOfWeek: 2, startTime: "14:00", endTime: "22:00" },
      { id: 3, dmId: 1, dayOfWeek: 3, startTime: "18:00", endTime: "23:00" },
      { id: 4, dmId: 1, dayOfWeek: 5, startTime: "14:00", endTime: "23:00" },
      { id: 5, dmId: 1, dayOfWeek: 6, startTime: "10:00", endTime: "23:00" },
      { id: 6, dmId: 1, dayOfWeek: 0, startTime: "10:00", endTime: "23:00" },
    ],
    skills: [
      { id: 1, dmId: 1, scriptId: 1, scriptName: "悬崖边上的根号3", proficiency: 95 },
      { id: 2, dmId: 1, scriptId: 2, scriptName: "年轮", proficiency: 90 },
      { id: 3, dmId: 1, scriptId: 5, scriptName: "死者在幻夜中醒来", proficiency: 85 },
    ],
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
  {
    id: 2,
    name: "小李",
    phone: "13800138002",
    avatarUrl: null,
    status: "active",
    availability: [
      { id: 7, dmId: 2, dayOfWeek: 1, startTime: "18:00", endTime: "23:00" },
      { id: 8, dmId: 2, dayOfWeek: 2, startTime: "18:00", endTime: "23:00" },
      { id: 9, dmId: 2, dayOfWeek: 3, startTime: "18:00", endTime: "23:00" },
      { id: 10, dmId: 2, dayOfWeek: 4, startTime: "18:00", endTime: "23:00" },
      { id: 11, dmId: 2, dayOfWeek: 5, startTime: "14:00", endTime: "23:00" },
      { id: 12, dmId: 2, dayOfWeek: 6, startTime: "10:00", endTime: "23:00" },
      { id: 13, dmId: 2, dayOfWeek: 0, startTime: "10:00", endTime: "23:00" },
    ],
    skills: [
      { id: 4, dmId: 2, scriptId: 2, scriptName: "年轮", proficiency: 95 },
      { id: 5, dmId: 2, scriptId: 3, scriptName: "窗边的女人", proficiency: 88 },
      { id: 6, dmId: 2, scriptId: 4, scriptName: "青楼", proficiency: 92 },
    ],
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
  {
    id: 3,
    name: "老王",
    phone: "13800138003",
    avatarUrl: null,
    status: "active",
    availability: [
      { id: 14, dmId: 3, dayOfWeek: 3, startTime: "14:00", endTime: "22:00" },
      { id: 15, dmId: 3, dayOfWeek: 4, startTime: "14:00", endTime: "22:00" },
      { id: 16, dmId: 3, dayOfWeek: 5, startTime: "14:00", endTime: "22:00" },
      { id: 17, dmId: 3, dayOfWeek: 6, startTime: "14:00", endTime: "22:00" },
      { id: 18, dmId: 3, dayOfWeek: 0, startTime: "14:00", endTime: "22:00" },
    ],
    skills: [
      { id: 7, dmId: 3, scriptId: 1, scriptName: "悬崖边上的根号3", proficiency: 85 },
      { id: 8, dmId: 3, scriptId: 3, scriptName: "窗边的女人", proficiency: 90 },
      { id: 9, dmId: 3, scriptId: 5, scriptName: "死者在幻夜中醒来", proficiency: 95 },
    ],
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
  {
    id: 4,
    name: "阿花",
    phone: "13800138004",
    avatarUrl: null,
    status: "active",
    availability: [
      { id: 19, dmId: 4, dayOfWeek: 1, startTime: "14:00", endTime: "23:00" },
      { id: 20, dmId: 4, dayOfWeek: 2, startTime: "14:00", endTime: "23:00" },
      { id: 21, dmId: 4, dayOfWeek: 4, startTime: "14:00", endTime: "23:00" },
      { id: 22, dmId: 4, dayOfWeek: 6, startTime: "10:00", endTime: "23:00" },
      { id: 23, dmId: 4, dayOfWeek: 0, startTime: "10:00", endTime: "23:00" },
    ],
    skills: [
      { id: 10, dmId: 4, scriptId: 2, scriptName: "年轮", proficiency: 88 },
      { id: 11, dmId: 4, scriptId: 4, scriptName: "青楼", proficiency: 95 },
      { id: 12, dmId: 4, scriptId: 1, scriptName: "悬崖边上的根号3", proficiency: 80 },
    ],
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
];

export const localScripts: Script[] = [
  {
    id: 1,
    name: "悬崖边上的根号3",
    type: "硬核推理",
    difficulty: "困难",
    duration: 360,
    playerCount: 7,
    description: "科幻硬核推理本，多重反转",
    coverUrl: null,
    createdAt: "2026-01-01T00:00:00",
  },
  {
    id: 2,
    name: "年轮",
    type: "情感还原",
    difficulty: "中等",
    duration: 300,
    playerCount: 5,
    description: "经典情感还原本，口碑极佳",
    coverUrl: null,
    createdAt: "2026-01-01T00:00:00",
  },
  {
    id: 3,
    name: "窗边的女人",
    type: "恐怖推理",
    difficulty: "中等",
    duration: 240,
    playerCount: 6,
    description: "南大碎尸案改编，细思极恐",
    coverUrl: null,
    createdAt: "2026-01-01T00:00:00",
  },
  {
    id: 4,
    name: "青楼",
    type: "欢乐机制",
    difficulty: "简单",
    duration: 240,
    playerCount: 7,
    description: "古风欢乐机制本，互动性强",
    coverUrl: null,
    createdAt: "2026-01-01T00:00:00",
  },
  {
    id: 5,
    name: "死者在幻夜中醒来",
    type: "硬核推理",
    difficulty: "困难",
    duration: 420,
    playerCount: 7,
    description: "罗莱特作品，叙诡天花板",
    coverUrl: null,
    createdAt: "2026-01-01T00:00:00",
  },
];

export const localSchedules: Schedule[] = [
  {
    id: 1,
    scriptId: 1,
    scriptName: "悬崖边上的根号3",
    dmId: 1,
    dmName: "老张",
    scheduleDate: "2026-06-07",
    startTime: "14:00",
    endTime: "20:00",
    status: "confirmed",
    playerCount: 5,
    maxPlayers: 7,
    roomNumber: "A101",
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
  {
    id: 2,
    scriptId: 2,
    scriptName: "年轮",
    dmId: 2,
    dmName: "小李",
    scheduleDate: "2026-06-07",
    startTime: "19:00",
    endTime: "24:00",
    status: "pending",
    playerCount: 3,
    maxPlayers: 5,
    roomNumber: "A102",
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
  {
    id: 3,
    scriptId: 3,
    scriptName: "窗边的女人",
    dmId: 3,
    dmName: "老王",
    scheduleDate: "2026-06-08",
    startTime: "14:00",
    endTime: "18:00",
    status: "confirmed",
    playerCount: 6,
    maxPlayers: 6,
    roomNumber: "B201",
    createdAt: "2026-01-01T00:00:00",
    updatedAt: "2026-01-01T00:00:00",
  },
];

export function createFallbackDmResponse(): DmResponse {
  return {
    dms: localDms,
    scripts: localScripts,
    schedules: localSchedules,
  };
}

export const localFeatures: FeatureItem[] = [
  {
    "id": 1,
    "title": "剧本库与DM管理",
    "description": "录入剧本信息（名称、类型、难度、时长、人数、主持人DM要求），上传剧本封面与简介，关联专属DM主持人，支持按标签筛选与搜索。",
    "status": "已上线",
    "metric": "88%"
  },
  {
    "id": 2,
    "title": "场次排期与拼车位",
    "description": "门店设置每日开放场次时段（如14:00场、19:00场），每场显示已报名人数和剩余空位，玩家可单人报名加入拼车位或自行组满局。",
    "status": "排期中",
    "metric": "31 单"
  },
  {
    "id": 3,
    "title": "玩家组局与角色分配",
    "description": "满局后DM可为玩家分配角色，支持随机分配与手动调整，系统记录每次组局玩家名单与角色分配结果。",
    "status": "巡检中",
    "metric": "10 项"
  },
  {
    "id": 4,
    "title": "会员积分与等级体系",
    "description": "注册会员消费积累积分，设置等级规则（如青铜/白银/黄金/钻石），不同等级享受折扣与优先拼车位权益，积分可兑换周边或抵扣费用。",
    "status": "优化中",
    "metric": "4 级"
  },
  {
    "id": 5,
    "title": "营收与上座率分析",
    "description": "管理员查看每日/周/月营收报表、各剧本上座率排行、DM带本场次与评分统计，支持导出营业数据。",
    "status": "可导出",
    "metric": "28 条"
  }
];

export const localKpis: KpiItem[] = [
  {
    "label": "今日处理",
    "value": "98",
    "trend": "+12%",
    "tone": "primary"
  },
  {
    "label": "预约/订单",
    "value": "31",
    "trend": "+8%",
    "tone": "warm"
  },
  {
    "label": "履约率",
    "value": "91%",
    "trend": "+3%",
    "tone": "cool"
  },
  {
    "label": "待处理",
    "value": "6",
    "trend": "需跟进",
    "tone": "neutral"
  }
];

export const operationRecords: OperationRecord[] = [
  {
    "key": "ldmurdergame-1",
    "name": "剧本库与DM管理",
    "owner": "运营组",
    "status": "已上线",
    "metric": "88%",
    "priority": "高"
  },
  {
    "key": "ldmurdergame-2",
    "name": "场次排期与拼车位",
    "owner": "管理员",
    "status": "排期中",
    "metric": "31 单",
    "priority": "中"
  },
  {
    "key": "ldmurdergame-3",
    "name": "玩家组局与角色分配",
    "owner": "服务台",
    "status": "巡检中",
    "metric": "10 项",
    "priority": "低"
  },
  {
    "key": "ldmurdergame-4",
    "name": "会员积分与等级体系",
    "owner": "财务组",
    "status": "优化中",
    "metric": "4 级",
    "priority": "高"
  },
  {
    "key": "ldmurdergame-5",
    "name": "营收与上座率分析",
    "owner": "审核组",
    "status": "可导出",
    "metric": "28 条",
    "priority": "中"
  }
];
