export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  status: string;
  metric: string;
}

export interface KpiItem {
  label: string;
  value: string;
  trend: string;
  tone: string;
}

export interface OperationRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  metric: string;
  priority: string;
}

export interface OverviewResponse {
  appName: string;
  appCode: string;
  description: string;
  features: FeatureItem[];
  kpis: KpiItem[];
  records: OperationRecord[];
}

export interface DmAvailability {
  id: number;
  dmId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface DmSkill {
  id: number;
  dmId: number;
  scriptId: number;
  scriptName: string;
  proficiency: number;
}

export interface Dm {
  id: number;
  name: string;
  phone: string;
  avatarUrl: string | null;
  status: string;
  availability: DmAvailability[];
  skills: DmSkill[];
  createdAt: string;
  updatedAt: string;
}

export interface Script {
  id: number;
  name: string;
  type: string;
  difficulty: string;
  duration: number;
  playerCount: number;
  description: string;
  coverUrl: string | null;
  createdAt: string;
}

export interface Schedule {
  id: number;
  scriptId: number;
  scriptName: string;
  dmId: number;
  dmName: string;
  scheduleDate: string;
  startTime: string;
  endTime: string;
  status: string;
  playerCount: number;
  maxPlayers: number;
  roomNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface AvailableDm {
  id: number;
  name: string;
  phone: string;
  status: "available" | "warning";
  proficiency: number;
  conflicts: string[];
}

export interface DmResponse {
  dms: Dm[];
  scripts: Script[];
  schedules: Schedule[];
}
