<script setup>
import { computed } from "vue";
import brandLogo from "../assets/logo.png";

const props = defineProps({
  status: { type: String, default: "disconnected" },
  activeTab: { type: String, default: "live" },
});

const emit = defineEmits(["change-tab"]);

const tabs = [
  { id: "live", label: "Live Dashboard" },
  { id: "settings", label: "Settings" },
  // { id: "architecture", label: "Architecture" },
  // { id: "debug", label: "Debug" },
];

const statusLabel = computed(() =>
  props.status === "connected"
    ? "Connected"
    : props.status === "connecting"
      ? "Connecting"
      : "Disconnected",
);
</script>

<template>
  <header class="top-nav glass-panel">
    <div class="brand-wrap">
      <div class="brand-icon">
        <img :src="brandLogo" alt="NPW logo" class="brand-logo" />
      </div>
      <div>
        <h1>NPW - EmotePulse Live</h1>
        <p>Feel the Moment — See It Live</p>
      </div>
    </div>

    <nav class="tab-row" aria-label="Dashboard tabs">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        :class="['tab-btn', { active: activeTab === tab.id }]"
        @click="emit('change-tab', tab.id)"
      >
        {{ tab.label }}
      </button>
    </nav>

    <div :class="['connection-pill', status]">
      <span class="dot"></span>
      {{ statusLabel }}
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.2rem;
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 24px rgba(45, 152, 255, 0.35);
}

.brand-logo {
  width: 100%;
  height: 100%;
  display: block;
}

.brand-wrap h1 {
  margin: 0;
  font-size: 1.2rem;
  letter-spacing: 0.01em;
}

.brand-wrap p {
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  color: var(--text-dim);
}

.tab-row {
  display: flex;
  gap: 0.55rem;
  justify-content: center;
  flex-wrap: wrap;
}

.tab-btn {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-dim);
  border-radius: 10px;
  padding: 0.5rem 0.75rem;
  font-weight: 600;
  font-size: 0.83rem;
  transition: all 0.22s ease;
  cursor: pointer;
}

.tab-btn:hover {
  transform: translateY(-1px);
  color: var(--text-main);
  border-color: rgba(255, 255, 255, 0.18);
}

.tab-btn.active {
  color: #ffffff;
  background: linear-gradient(110deg, rgba(120, 67, 255, 0.9), rgba(39, 147, 255, 0.85));
  border-color: rgba(151, 198, 255, 0.65);
  box-shadow: 0 10px 24px rgba(77, 111, 255, 0.28);
}

.connection-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  border-radius: 999px;
  padding: 0.4rem 0.8rem;
  border: 1px solid;
  font-size: 0.8rem;
  font-weight: 700;
}

.connection-pill.connected {
  color: #67f6b3;
  background: rgba(4, 128, 86, 0.25);
  border-color: rgba(83, 255, 180, 0.35);
}

.connection-pill.connecting {
  color: #ffd983;
  background: rgba(130, 92, 12, 0.24);
  border-color: rgba(255, 206, 108, 0.38);
}

.connection-pill.disconnected {
  color: #ff8fa8;
  background: rgba(132, 36, 51, 0.2);
  border-color: rgba(255, 133, 157, 0.32);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 12px currentColor;
}

@media (max-width: 980px) {
  .top-nav {
    grid-template-columns: 1fr;
    justify-items: start;
  }

  .tab-row {
    justify-content: flex-start;
  }
}
</style>
