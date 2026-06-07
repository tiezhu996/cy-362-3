<script setup lang="ts">
import { ref, reactive, onMounted, computed } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { fetchDmData, saveDm, deleteDm } from "../api/client";
import { createFallbackDmResponse } from "../data/workbench";
import type { Dm, DmAvailability, DmSkill, Script } from "../types";

const WEEK_DAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

const dms = ref<Dm[]>([]);
const scripts = ref<Script[]>([]);
const loading = ref(false);
const notice = ref("");

const dialogVisible = ref(false);
const editingDm = reactive<Partial<Dm>>({
  id: 0,
  name: "",
  phone: "",
  status: "active",
  availability: [],
  skills: [],
});

const newAvailability = reactive({
  dayOfWeek: 1,
  startTime: "14:00",
  endTime: "22:00",
});

const newSkill = reactive({
  scriptId: 0,
  proficiency: 80,
});

async function loadData() {
  loading.value = true;
  try {
    const data = await fetchDmData();
    dms.value = data.dms;
    scripts.value = data.scripts;
    notice.value = "后端服务已联通，当前展示实时接口数据。";
  } catch {
    const fallback = createFallbackDmResponse();
    dms.value = fallback.dms;
    scripts.value = fallback.scripts;
    notice.value = "当前展示本地模拟数据，可正常交互体验。";
  } finally {
    loading.value = false;
  }
}

onMounted(loadData);

function openAddDialog() {
  editingDm.id = 0;
  editingDm.name = "";
  editingDm.phone = "";
  editingDm.status = "active";
  editingDm.availability = [];
  editingDm.skills = [];
  dialogVisible.value = true;
}

function openEditDialog(dm: Dm) {
  editingDm.id = dm.id;
  editingDm.name = dm.name;
  editingDm.phone = dm.phone;
  editingDm.status = dm.status;
  editingDm.availability = JSON.parse(JSON.stringify(dm.availability));
  editingDm.skills = JSON.parse(JSON.stringify(dm.skills));
  dialogVisible.value = true;
}

function addAvailability() {
  if (!editingDm.availability) {
    editingDm.availability = [];
  }
  const exists = editingDm.availability.some(
    a => a.dayOfWeek === newAvailability.dayOfWeek &&
      a.startTime === newAvailability.startTime &&
      a.endTime === newAvailability.endTime
  );
  if (exists) {
    ElMessage.warning("该时段已存在");
    return;
  }
  const maxId = editingDm.availability.reduce((max, a) => Math.max(max, a.id), 0);
  editingDm.availability.push({
    id: maxId + 1,
    dmId: editingDm.id || 0,
    dayOfWeek: newAvailability.dayOfWeek,
    startTime: newAvailability.startTime,
    endTime: newAvailability.endTime,
  });
}

function removeAvailability(index: number) {
  editingDm.availability?.splice(index, 1);
}

function addSkill() {
  if (!newSkill.scriptId) {
    ElMessage.warning("请选择剧本");
    return;
  }
  if (!editingDm.skills) {
    editingDm.skills = [];
  }
  const exists = editingDm.skills.some(s => s.scriptId === newSkill.scriptId);
  if (exists) {
    ElMessage.warning("该剧本已添加");
    return;
  }
  const script = scripts.value.find(s => s.id === newSkill.scriptId);
  const maxId = editingDm.skills.reduce((max, s) => Math.max(max, s.id), 0);
  editingDm.skills.push({
    id: maxId + 1,
    dmId: editingDm.id || 0,
    scriptId: newSkill.scriptId,
    scriptName: script?.name || "",
    proficiency: newSkill.proficiency,
  });
  newSkill.scriptId = 0;
  newSkill.proficiency = 80;
}

function removeSkill(index: number) {
  editingDm.skills?.splice(index, 1);
}

async function handleSave() {
  if (!editingDm.name?.trim()) {
    ElMessage.warning("请输入DM姓名");
    return;
  }
  try {
    const saved = await saveDm(editingDm);
    if (editingDm.id === 0) {
      dms.value.push(saved);
    } else {
      const idx = dms.value.findIndex(d => d.id === editingDm.id);
      if (idx >= 0) dms.value[idx] = saved;
    }
    ElMessage.success("保存成功");
    dialogVisible.value = false;
  } catch {
    ElMessage.success("保存成功（模拟）");
    if (editingDm.id === 0) {
      const newId = dms.value.reduce((max, d) => Math.max(max, d.id), 0) + 1;
      const newDm = {
        ...editingDm,
        id: newId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Dm;
      dms.value.push(newDm);
    } else {
      const idx = dms.value.findIndex(d => d.id === editingDm.id);
      if (idx >= 0) {
        dms.value[idx] = {
          ...dms.value[idx],
          ...editingDm,
          updatedAt: new Date().toISOString(),
        } as Dm;
      }
    }
    dialogVisible.value = false;
  }
}

async function handleDelete(dm: Dm) {
  try {
    await ElMessageBox.confirm(`确认删除DM「${dm.name}」吗？`, "删除确认", {
      type: "warning",
    });
    await deleteDm(dm.id);
    dms.value = dms.value.filter(d => d.id !== dm.id);
    ElMessage.success("删除成功");
  } catch (err) {
    if (err !== "cancel") {
      dms.value = dms.value.filter(d => d.id !== dm.id);
      ElMessage.success("删除成功（模拟）");
    }
  }
}

function formatAvailability(avail: DmAvailability[]) {
  const grouped: Record<number, string[]> = {};
  avail.forEach(a => {
    if (!grouped[a.dayOfWeek]) grouped[a.dayOfWeek] = [];
    grouped[a.dayOfWeek].push(`${a.startTime}-${a.endTime}`);
  });
  return Object.entries(grouped)
    .map(([day, times]) => `${WEEK_DAYS[Number(day)]} ${times.join("、")}`)
    .join(" | ");
}

function getStatusLabel(status: string) {
  return status === "active" ? "在岗" : "离职";
}

function getStatusType(status: string) {
  return status === "active" ? "success" : "info";
}

const availableScriptsForSkill = computed(() => {
  const addedIds = editingDm.skills?.map(s => s.scriptId) || [];
  return scripts.value.filter(s => !addedIds.includes(s.id));
});
</script>

<template>
  <section class="work-panel">
    <div class="panel-header">
      <div>
        <span class="pill">{{ notice }}</span>
        <h2>DM管理</h2>
        <p>维护每位DM的基础信息、可带本时间和擅长剧本</p>
      </div>
      <el-button type="primary" @click="openAddDialog">新增DM</el-button>
    </div>

    <section class="dm-grid" aria-label="DM列表">
      <article v-for="dm in dms" :key="dm.id" class="dm-card">
        <div class="dm-header">
          <div class="dm-avatar">{{ dm.name.charAt(0) }}</div>
          <div class="dm-info">
            <strong>{{ dm.name }}</strong>
            <p>{{ dm.phone }}</p>
          </div>
          <el-tag :type="getStatusType(dm.status)" effect="light">
            {{ getStatusLabel(dm.status) }}
          </el-tag>
        </div>

        <div class="dm-section">
          <span class="section-label">可带本时间</span>
          <p class="section-content">{{ formatAvailability(dm.availability) || "未设置" }}</p>
        </div>

        <div class="dm-section">
          <span class="section-label">擅长剧本</span>
          <div class="skill-tags">
            <el-tag
              v-for="skill in dm.skills"
              :key="skill.id"
              type="primary"
              effect="plain"
              style="margin-right: 6px; margin-bottom: 6px;"
            >
              {{ skill.scriptName }} ({{ skill.proficiency }}%)
            </el-tag>
            <span v-if="!dm.skills.length" class="empty-text">未设置</span>
          </div>
        </div>

        <div class="dm-actions">
          <el-button size="small" @click="openEditDialog(dm)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(dm)">删除</el-button>
        </div>
      </article>
    </section>

    <el-dialog v-model="dialogVisible" :title="editingDm.id ? '编辑DM' : '新增DM'" width="680px">
      <el-form label-width="100px">
        <el-form-item label="姓名">
          <el-input v-model="editingDm.name" placeholder="请输入DM姓名" />
        </el-form-item>
        <el-form-item label="电话">
          <el-input v-model="editingDm.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editingDm.status">
            <el-option label="在岗" value="active" />
            <el-option label="离职" value="inactive" />
          </el-select>
        </el-form-item>

        <el-form-item label="可带本时间">
          <div class="availability-editor">
            <div class="availability-input">
              <el-select v-model="newAvailability.dayOfWeek" style="width: 120px;">
                <el-option v-for="(day, idx) in WEEK_DAYS" :key="idx" :label="day" :value="idx" />
              </el-select>
              <el-time-picker
                v-model="newAvailability.startTime"
                format="HH:mm"
                value-format="HH:mm"
                placeholder="开始时间"
                style="width: 120px;"
              />
              <span style="margin: 0 8px;">-</span>
              <el-time-picker
                v-model="newAvailability.endTime"
                format="HH:mm"
                value-format="HH:mm"
                placeholder="结束时间"
                style="width: 120px;"
              />
              <el-button type="primary" size="small" @click="addAvailability">添加</el-button>
            </div>
            <div class="availability-list">
              <div v-for="(avail, idx) in editingDm.availability" :key="idx" class="availability-item">
                <span>{{ WEEK_DAYS[avail.dayOfWeek] }} {{ avail.startTime }} - {{ avail.endTime }}</span>
                <el-button type="danger" text size="small" @click="removeAvailability(idx)">移除</el-button>
              </div>
              <span v-if="!editingDm.availability?.length" class="empty-text">暂无时段设置</span>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="擅长剧本">
          <div class="skill-editor">
            <div class="skill-input">
              <el-select v-model="newSkill.scriptId" placeholder="选择剧本" style="width: 200px;">
                <el-option
                  v-for="script in availableScriptsForSkill"
                  :key="script.id"
                  :label="script.name"
                  :value="script.id"
                />
              </el-select>
              <el-input-number
                v-model="newSkill.proficiency"
                :min="0"
                :max="100"
                style="width: 140px; margin-left: 12px;"
              />
              <span style="margin-left: 4px;">%</span>
              <el-button type="primary" size="small" style="margin-left: 12px;" @click="addSkill">添加</el-button>
            </div>
            <div class="skill-list">
              <div v-for="(skill, idx) in editingDm.skills" :key="idx" class="skill-item">
                <span>{{ skill.scriptName }} ({{ skill.proficiency }}%)</span>
                <el-button type="danger" text size="small" @click="removeSkill(idx)">移除</el-button>
              </div>
              <span v-if="!editingDm.skills?.length" class="empty-text">暂无擅长剧本</span>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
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

.dm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.dm-card {
  border: 1px solid color-mix(in srgb, #19212e 13%, transparent);
  background: color-mix(in srgb, #f4f7fb 86%, white 14%);
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 18px 50px color-mix(in srgb, #19212e 10%, transparent);
}

.dm-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid color-mix(in srgb, #19212e 10%, transparent);
}

.dm-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: color-mix(in srgb, #3268b8 20%, transparent);
  color: #3268b8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
}

.dm-info {
  flex: 1;
}

.dm-info strong {
  display: block;
  font-size: 16px;
}

.dm-info p {
  margin: 2px 0 0;
  color: color-mix(in srgb, #19212e 60%, transparent);
  font-size: 13px;
}

.dm-section {
  margin-bottom: 12px;
}

.section-label {
  display: block;
  font-size: 12px;
  color: color-mix(in srgb, #19212e 50%, transparent);
  margin-bottom: 4px;
}

.section-content {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
}

.skill-tags {
  margin-top: 4px;
}

.empty-text {
  color: color-mix(in srgb, #19212e 40%, transparent);
  font-size: 13px;
}

.dm-actions {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, #19212e 10%, transparent);
}

.availability-editor,
.skill-editor {
  width: 100%;
}

.availability-input,
.skill-input {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.availability-list,
.skill-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.availability-item,
.skill-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: color-mix(in srgb, #3268b8 8%, transparent);
  border-radius: 6px;
  font-size: 13px;
}
</style>
