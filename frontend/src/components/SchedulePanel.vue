<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from "vue";
import { ElMessage } from "element-plus";
import { fetchDmData, fetchAvailableDms, createSchedule } from "../api/client";
import { createFallbackDmResponse, localDms, localSchedules, localScripts } from "../data/workbench";
import type { Script, Schedule, AvailableDm } from "../types";

const STATUS_MAP: Record<string, { label: string; type: string }> = {
  pending: { label: "待确认", type: "warning" },
  confirmed: { label: "已确认", type: "success" },
  cancelled: { label: "已取消", type: "info" },
};

const scripts = ref<Script[]>([]);
const schedules = ref<Schedule[]>([]);
const availableDms = ref<AvailableDm[]>([]);
const notice = ref("");
const checkingAvailability = ref(false);

const dialogVisible = ref(false);
const scheduleForm = reactive({
  scriptId: null as number | null,
  dmId: 0,
  scheduleDate: "",
  startTime: "14:00",
  endTime: "20:00",
  maxPlayers: 6,
  roomNumber: "",
});

function getTodayStr() {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

async function loadData() {
  try {
    const data = await fetchDmData();
    scripts.value = data.scripts;
    schedules.value = data.schedules;
    notice.value = "后端服务已联通，当前展示实时接口数据。";
  } catch {
    const fallback = createFallbackDmResponse();
    scripts.value = fallback.scripts;
    schedules.value = fallback.schedules;
    notice.value = "当前展示本地模拟数据，可正常交互体验。";
  }
}

onMounted(() => {
  loadData();
  scheduleForm.scheduleDate = getTodayStr();
});

watch(
  () => [scheduleForm.scheduleDate, scheduleForm.startTime, scheduleForm.endTime, scheduleForm.scriptId],
  async () => {
    if (scheduleForm.scheduleDate && scheduleForm.startTime && scheduleForm.endTime) {
      await checkAvailableDms();
    }
  }
);

async function checkAvailableDms() {
  if (!scheduleForm.scheduleDate || !scheduleForm.startTime || !scheduleForm.endTime) {
    return;
  }
  checkingAvailability.value = true;
  try {
    const result = await fetchAvailableDms(
      scheduleForm.scheduleDate,
      scheduleForm.startTime + ":00",
      scheduleForm.endTime + ":00",
      scheduleForm.scriptId ?? undefined
    );
    availableDms.value = result;
  } catch {
    availableDms.value = simulateAvailableDms();
  } finally {
    checkingAvailability.value = false;
  }
}

function simulateAvailableDms(): AvailableDm[] {
  const dayOfWeek = new Date(scheduleForm.scheduleDate).getDay();
  const startMinutes = timeToMinutes(scheduleForm.startTime);
  const endMinutes = timeToMinutes(scheduleForm.endTime);
  const scriptId = scheduleForm.scriptId ?? undefined;

  const result: AvailableDm[] = [];

  for (const dm of localDms) {
    if (dm.status !== "active") continue;

    const conflicts: string[] = [];
    let isAvailable = false;

    for (const avail of dm.availability) {
      if (avail.dayOfWeek === dayOfWeek) {
        const availStart = timeToMinutes(avail.startTime);
        const availEnd = timeToMinutes(avail.endTime);
        if (startMinutes >= availStart && endMinutes <= availEnd) {
          isAvailable = true;
        } else {
          conflicts.push(`可用时段: ${avail.startTime} - ${avail.endTime}`);
        }
      }
    }

    if (!isAvailable) {
      if (conflicts.length === 0) {
        conflicts.push("该DM当日不上班");
      }
      continue;
    }

    for (const sched of localSchedules) {
      if (
        sched.dmId === dm.id &&
        sched.scheduleDate === scheduleForm.scheduleDate &&
        sched.status !== "cancelled"
      ) {
        const schedStart = timeToMinutes(sched.startTime);
        const schedEnd = timeToMinutes(sched.endTime);
        if (startMinutes < schedEnd && endMinutes > schedStart) {
          conflicts.push(
            `与已有场次冲突: ${sched.scriptName} (${sched.startTime}-${sched.endTime})`
          );
        }
      }
    }

    let proficiency = 0;
    if (scriptId) {
      const skill = dm.skills.find(s => s.scriptId === scriptId);
      if (skill) {
        proficiency = skill.proficiency;
      } else {
        conflicts.push("该DM不擅长此剧本");
      }
    }

    result.push({
      id: dm.id,
      name: dm.name,
      phone: dm.phone,
      status: conflicts.length === 0 ? "available" : "warning",
      proficiency,
      conflicts,
    });
  }

  return result.sort((a, b) => {
    if (a.conflicts.length > 0 && b.conflicts.length === 0) return 1;
    if (a.conflicts.length === 0 && b.conflicts.length > 0) return -1;
    return b.proficiency - a.proficiency;
  });
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

async function openAddDialog() {
  scheduleForm.scriptId = null;
  scheduleForm.dmId = 0;
  scheduleForm.scheduleDate = getTodayStr();
  scheduleForm.startTime = "14:00";
  scheduleForm.endTime = "20:00";
  scheduleForm.maxPlayers = 6;
  scheduleForm.roomNumber = "";
  availableDms.value = [];
  dialogVisible.value = true;
  await checkAvailableDms();
}

function selectDm(dm: AvailableDm) {
  if (dm.status === "warning" && dm.conflicts.length > 0) {
    ElMessage.warning("该DM存在冲突，请谨慎选择");
  }
  scheduleForm.dmId = dm.id;
}

function getScriptById(id: number) {
  return scripts.value.find(s => s.id === id) || localScripts.find(s => s.id === id);
}

async function handleSubmit() {
  if (!scheduleForm.scriptId) {
    ElMessage.warning("请选择剧本");
    return;
  }
  if (!scheduleForm.dmId) {
    ElMessage.warning("请选择DM");
    return;
  }
  if (!scheduleForm.roomNumber.trim()) {
    ElMessage.warning("请输入房间号");
    return;
  }

  const selectedDm = availableDms.value.find(d => d.id === scheduleForm.dmId);
  if (selectedDm?.status === "warning" && selectedDm.conflicts.length > 0) {
    try {
      await import("element-plus").then(async ({ ElMessageBox }) => {
        await ElMessageBox.confirm(
          "所选DM存在冲突，确定要继续排期吗？",
          "冲突确认",
          { type: "warning" }
        );
        doSubmit();
      });
    } catch {
      return;
    }
  } else {
    doSubmit();
  }
}

async function doSubmit() {
  const script = getScriptById(scheduleForm.scriptId!);
  const dm = availableDms.value.find(d => d.id === scheduleForm.dmId);
  try {
    const newSchedule = await createSchedule({
      scriptId: scheduleForm.scriptId!,
      dmId: scheduleForm.dmId,
      scheduleDate: scheduleForm.scheduleDate,
      startTime: scheduleForm.startTime,
      endTime: scheduleForm.endTime,
      maxPlayers: scheduleForm.maxPlayers,
      roomNumber: scheduleForm.roomNumber,
      status: "pending",
      playerCount: 0,
    });
    schedules.value.push(newSchedule);
    ElMessage.success("排期成功");
    dialogVisible.value = false;
  } catch {
    const newId = Math.max(0, ...schedules.value.map(s => s.id)) + 1;
    const simulated: Schedule = {
      id: newId,
      scriptId: scheduleForm.scriptId!,
      scriptName: script?.name || "",
      dmId: scheduleForm.dmId,
      dmName: dm?.name || "",
      scheduleDate: scheduleForm.scheduleDate,
      startTime: scheduleForm.startTime,
      endTime: scheduleForm.endTime,
      status: "pending",
      playerCount: 0,
      maxPlayers: scheduleForm.maxPlayers,
      roomNumber: scheduleForm.roomNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    schedules.value.push(simulated);
    ElMessage.success("排期成功（模拟）");
    dialogVisible.value = false;
  }
}

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}小时${m}分钟` : `${h}小时`;
}

const groupedSchedules = computed(() => {
  const groups: Record<string, Schedule[]> = {};
  [...schedules.value]
    .sort((a, b) => {
      if (a.scheduleDate !== b.scheduleDate) {
        return a.scheduleDate.localeCompare(b.scheduleDate);
      }
      return a.startTime.localeCompare(b.startTime);
    })
    .forEach(s => {
      if (!groups[s.scheduleDate]) groups[s.scheduleDate] = [];
      groups[s.scheduleDate].push(s);
    });
  return groups;
});

function formatDateLabel(dateStr: string) {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (dateStr === today.toISOString().split("T")[0]) return "今天";
  if (dateStr === tomorrow.toISOString().split("T")[0]) return "明天";

  const weekDays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return `${date.getMonth() + 1}月${date.getDate()}日 ${weekDays[date.getDay()]}`;
}
</script>

<template>
  <section class="work-panel">
    <div class="panel-header">
      <div>
        <span class="pill">{{ notice }}</span>
        <h2>场次排期</h2>
        <p>智能筛选空闲DM，自动检测冲突，高效安排场次</p>
      </div>
      <el-button type="primary" @click="openAddDialog">新增排期</el-button>
    </div>

    <div class="schedule-groups">
      <div v-for="(list, date) in groupedSchedules" :key="date" class="schedule-group">
        <h3 class="group-date">{{ formatDateLabel(date as string) }}</h3>
        <div class="schedule-cards">
          <article v-for="sched in list" :key="sched.id" class="schedule-card">
            <div class="schedule-time">
              <strong>{{ sched.startTime }}</strong>
              <span>至</span>
              <strong>{{ sched.endTime }}</strong>
            </div>
            <div class="schedule-info">
              <h4>{{ sched.scriptName }}</h4>
              <p>
                <span>DM: {{ sched.dmName }}</span>
                <span class="dot">·</span>
                <span>房间: {{ sched.roomNumber }}</span>
              </p>
              <div class="schedule-meta">
                <span class="player-count">{{ sched.playerCount }}/{{ sched.maxPlayers }}人</span>
                <el-tag size="small" :type="STATUS_MAP[sched.status]?.type || 'info'">
                  {{ STATUS_MAP[sched.status]?.label || sched.status }}
                </el-tag>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <el-dialog v-model="dialogVisible" title="新增排期" width="720px">
      <el-form label-width="100px">
        <el-form-item label="剧本">
          <el-select v-model="scheduleForm.scriptId" placeholder="选择剧本" style="width: 100%;">
            <el-option
              v-for="script in scripts"
              :key="script.id"
              :label="script.name"
              :value="script.id"
            >
              <span>{{ script.name }}</span>
              <span style="float: right; color: #8492a6; font-size: 13px;">
                {{ script.type }} · {{ formatDuration(script.duration) }} · {{ script.playerCount }}人
              </span>
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="日期">
          <el-date-picker
            v-model="scheduleForm.scheduleDate"
            type="date"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 100%;"
          />
        </el-form-item>

        <el-form-item label="时段">
          <el-time-picker
            v-model="scheduleForm.startTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="开始时间"
            style="width: 48%;"
          />
          <span style="margin: 0 8px;">至</span>
          <el-time-picker
            v-model="scheduleForm.endTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="结束时间"
            style="width: 48%;"
          />
        </el-form-item>

        <el-form-item label="房间">
          <el-input v-model="scheduleForm.roomNumber" placeholder="如：A101" style="width: 200px;" />
          <el-input-number
            v-model="scheduleForm.maxPlayers"
            :min="2"
            :max="12"
            style="margin-left: 12px;"
          />
          <span style="margin-left: 4px;">人</span>
        </el-form-item>

        <el-form-item label="选择DM">
          <div class="dm-selector">
            <div class="selector-header">
              <span v-if="checkingAvailability" class="loading-text">正在查询可用DM...</span>
              <span v-else-if="availableDms.length === 0" class="empty-text">
                请先选择日期和时段，系统将自动筛选可用DM
              </span>
              <span v-else>
                共找到 <strong>{{ availableDms.length }}</strong> 位可用DM
                <span class="hint">（按空闲状态和熟练度排序）</span>
              </span>
            </div>
            <div class="dm-list">
              <div
                v-for="dm in availableDms"
                :key="dm.id"
                class="dm-option"
                :class="{ active: scheduleForm.dmId === dm.id, warning: dm.status === 'warning' }"
                @click="selectDm(dm)"
              >
                <div class="dm-option-header">
                  <div class="dm-option-avatar">{{ dm.name.charAt(0) }}</div>
                  <div class="dm-option-info">
                    <strong>{{ dm.name }}</strong>
                    <span class="dm-phone">{{ dm.phone }}</span>
                  </div>
                  <div class="dm-option-status">
                    <el-tag v-if="dm.status === 'available'" type="success" size="small">
                      可预约
                    </el-tag>
                    <el-tag v-else type="warning" size="small">
                      有冲突
                    </el-tag>
                    <span v-if="dm.proficiency > 0" class="proficiency">
                      熟练度 {{ dm.proficiency }}%
                    </span>
                  </div>
                </div>
                <div v-if="dm.conflicts.length > 0" class="dm-conflicts">
                  <el-alert
                    v-for="(conflict, idx) in dm.conflicts"
                    :key="idx"
                    :title="conflict"
                    type="warning"
                    size="small"
                    :closable="false"
                    style="margin-bottom: 4px;"
                  />
                </div>
              </div>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确认排期</el-button>
      </template>
    </el-dialog>
  </section>
</template>

<style scoped>
.panel-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 20px;
}

.panel-header h2 {
  margin: 8px 0 4px;
}

.panel-header p {
  color: color-mix(in srgb, #19212e 72%, #3268b8 28%);
  margin: 0;
}

.schedule-groups {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.group-date {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 600;
  color: #3268b8;
}

.schedule-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.schedule-card {
  display: flex;
  gap: 16px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, #19212e 13%, transparent);
  background: color-mix(in srgb, #f4f7fb 86%, white 14%);
  border-radius: 8px;
  box-shadow: 0 8px 24px color-mix(in srgb, #19212e 8%, transparent);
}

.schedule-time {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 80px;
  padding-right: 16px;
  border-right: 2px solid color-mix(in srgb, #3268b8 20%, transparent);
}

.schedule-time strong {
  font-size: 18px;
  font-weight: 700;
  color: #3268b8;
}

.schedule-time span {
  font-size: 12px;
  color: color-mix(in srgb, #19212e 40%, transparent);
  margin: 2px 0;
}

.schedule-info h4 {
  margin: 0 0 6px;
  font-size: 15px;
}

.schedule-info p {
  margin: 0 0 8px;
  font-size: 13px;
  color: color-mix(in srgb, #19212e 60%, transparent);
}

.dot {
  margin: 0 6px;
  color: color-mix(in srgb, #19212e 30%, transparent);
}

.schedule-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.player-count {
  font-size: 13px;
  font-weight: 600;
  color: #cf5c36;
}

.dm-selector {
  width: 100%;
}

.selector-header {
  padding: 10px 12px;
  background: color-mix(in srgb, #3268b8 8%, transparent);
  border-radius: 6px;
  font-size: 13px;
  color: color-mix(in srgb, #19212e 70%, transparent);
  margin-bottom: 10px;
}

.selector-header strong {
  color: #3268b8;
}

.selector-header .hint {
  color: color-mix(in srgb, #19212e 40%, transparent);
  font-size: 12px;
}

.loading-text {
  color: #3268b8;
}

.empty-text {
  color: color-mix(in srgb, #19212e 40%, transparent);
}

.dm-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 340px;
  overflow-y: auto;
}

.dm-option {
  padding: 12px;
  border: 2px solid color-mix(in srgb, #19212e 10%, transparent);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.dm-option:hover {
  border-color: color-mix(in srgb, #3268b8 50%, transparent);
  background: color-mix(in srgb, #3268b8 4%, transparent);
}

.dm-option.active {
  border-color: #3268b8;
  background: color-mix(in srgb, #3268b8 8%, transparent);
}

.dm-option.warning {
  border-color: color-mix(in srgb, #e6a23c 40%, transparent);
}

.dm-option.warning.active {
  border-color: #e6a23c;
  background: color-mix(in srgb, #e6a23c 8%, transparent);
}

.dm-option-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dm-option-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: color-mix(in srgb, #3268b8 20%, transparent);
  color: #3268b8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
}

.dm-option-info {
  flex: 1;
}

.dm-option-info strong {
  display: block;
  font-size: 15px;
}

.dm-phone {
  font-size: 12px;
  color: color-mix(in srgb, #19212e 50%, transparent);
}

.dm-option-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.proficiency {
  font-size: 12px;
  font-weight: 600;
  color: #3268b8;
}

.dm-conflicts {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed color-mix(in srgb, #19212e 10%, transparent);
}
</style>
