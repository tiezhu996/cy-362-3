<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchOverview } from "./api/client";
import { APP_CODE, APP_NAME } from "./constants/app";
import { REQUEST_MESSAGES } from "./constants/messages";
import { createFallbackOverview } from "./state/dashboard";
import { routes } from "./routes";
import type { OverviewResponse } from "./types";
import FeatureStrip from "./components/FeatureStrip.vue";
import MetricGrid from "./components/MetricGrid.vue";
import OperationsTable from "./components/OperationsTable.vue";
import DmManager from "./components/DmManager.vue";
import SchedulePanel from "./components/SchedulePanel.vue";

const route = useRoute();
const router = useRouter();

const overview = ref<OverviewResponse>(createFallbackOverview());
const notice = ref(REQUEST_MESSAGES.overviewFallback);

const currentPath = computed(() => route.path);

function navigate(path: string) {
  router.push(path);
}

function goHealth() {
  window.location.href = REQUEST_MESSAGES.healthPath;
}

onMounted(async () => {
  try {
    overview.value = await fetchOverview();
    notice.value = "后端服务已联通，当前展示实时接口数据。";
  } catch {
    notice.value = REQUEST_MESSAGES.overviewFallback;
  }
});
</script>

<template>
  <main class="app-shell">
    <header class="topbar">
      <div class="brand-wrapper">
        <span class="brand-code">{{ APP_CODE }}</span>
        <h1 class="brand-title">{{ APP_NAME }}</h1>
      </div>
      <nav class="nav-tabs">
        <button
          v-for="r in routes"
          :key="r.path"
          class="nav-tab"
          :class="{ active: currentPath === r.path }"
          @click="navigate(r.path)"
        >
          {{ r.label }}
        </button>
      </nav>
      <el-button type="primary" size="small" @click="goHealth">API Health</el-button>
    </header>

    <section class="workspace">
      <template v-if="currentPath === '/'">
        <div class="lead-grid">
          <article class="hero-panel">
            <span class="pill">{{ notice }}</span>
            <h2>{{ overview.appName }}</h2>
            <p>{{ overview.description }}</p>
          </article>
          <MetricGrid :items="overview.kpis" />
        </div>
        <FeatureStrip :items="overview.features" />
        <section class="work-panel">
          <h2>运营任务流</h2>
          <OperationsTable :records="overview.records" />
        </section>
      </template>

      <template v-else-if="currentPath === '/dm'">
        <DmManager />
      </template>

      <template v-else-if="currentPath === '/schedule'">
        <SchedulePanel />
      </template>

      <template v-else>
        <section class="work-panel">
          <div class="panel-header">
            <div>
              <span class="pill">功能建设中</span>
              <h2>{{ routes.find(r => r.path === currentPath)?.label }}</h2>
              <p>该模块正在规划开发中，敬请期待</p>
            </div>
          </div>
          <div class="placeholder">
            <div class="placeholder-icon">🚧</div>
            <p>功能开发中，后续版本上线</p>
          </div>
        </section>
      </template>
    </section>
  </main>
</template>

<style scoped>
.brand-wrapper {
  flex-shrink: 0;
}

.nav-tabs {
  display: flex;
  gap: 4px;
  flex: 1;
  justify-content: center;
}

.nav-tab {
  padding: 8px 16px;
  border: none;
  background: transparent;
  color: color-mix(in srgb, #19212e 60%, transparent);
  font-size: 14px;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.nav-tab:hover {
  background: color-mix(in srgb, #3268b8 8%, transparent);
  color: #3268b8;
}

.nav-tab.active {
  background: color-mix(in srgb, #3268b8 14%, transparent);
  color: #3268b8;
  font-weight: 600;
}

.placeholder {
  text-align: center;
  padding: 60px 20px;
  color: color-mix(in srgb, #19212e 40%, transparent);
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.placeholder p {
  margin: 0;
  font-size: 15px;
}

@media (max-width: 860px) {
  .topbar {
    flex-direction: column;
    align-items: stretch;
  }

  .nav-tabs {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .nav-tab {
    flex-shrink: 0;
  }
}
</style>
