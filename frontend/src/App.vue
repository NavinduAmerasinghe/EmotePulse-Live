<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import Navbar from "./components/Navbar.vue";
import HeroMomentCard from "./components/HeroMomentCard.vue";
import StatsCards from "./components/StatsCards.vue";
import LineChart from "./components/LineChart.vue";
import BarChart from "./components/BarChart.vue";
import FloatingEmotes from "./components/FloatingEmotes.vue";
import TimelineList from "./components/TimelineList.vue";
import SettingsPanel from "./components/SettingsPanel.vue";
import RawEmoteTicker from "./components/RawEmoteTicker.vue";
import ArchDiagram from "./components/ArchDiagram.vue";
import LiveStreamPreview from "./components/LiveStreamPreview.vue";
import liveVideoFile from "./assets/video.mp4";
import { useWebSocket } from "./composables/useWebSocket";
import { useSettingsApi } from "./composables/useSettingsApi";

const api = useSettingsApi("/api");
const ALLOWED_EMOTES = ["😀", "😡", "😮", "😂", "👍"];
const liveVideoPath = liveVideoFile;

const activeTab = ref("live");
const protocol = window.location.protocol === "https:" ? "wss" : "ws";
const { status: connectionStatus, lastPing, moments: wsMoments, rawEmotes } = useWebSocket(`${protocol}://${window.location.host}/ws/`);

const latestMoment = ref(null);
const moments = ref([]);
const totalEmotes = ref(0);
const threshold = ref(0.15);
const activeEmotes = ref([...ALLOWED_EMOTES]);

const chartData = reactive({
  line: [],
  bar: ALLOWED_EMOTES.map((emote) => ({ emote, value: 0 })),
});

const floatingParticles = ref([]);
const momentsDetected = computed(() => moments.value.length);

// import { watch } from "vue"; // add watch to the existing vue import on line 2

watch(wsMoments, (newList) => {
  if (newList.length === 0) return;
  const newest = newList[0].payload;
  const moment = normalizeMoment(newest);
  if (!moment) return;

  latestMoment.value = moment;
  moments.value.unshift(moment);
  if (moments.value.length > 140) moments.value.pop();

  totalEmotes.value += moment.count;
  updateCharts(moment);

  if (moment.significant) spawnFloatingEmotes(moment.emote);
}, { deep: true });

const debugEvents = computed(() =>
  moments.value.slice(0, 6).map((item) => ({
    emote: item.emote,
    count: item.count,
    ratio: Number((item.ratio * 100).toFixed(1)),
    intensity: Number(item.intensity.toFixed(2)),
    time: new Date(item.time).toLocaleTimeString(),
  })),
);

let statsTimer = null;
let thresholdTimer = null;

function normalizeMoment(payload) {
  const ratio = Number(payload?.ratio || 0);
  const count = Number(payload?.count || 0);
  const total = Number(payload?.total || 0);
  const normalizedEmote = payload?.emote || "";

  if (!ALLOWED_EMOTES.includes(normalizedEmote)) return null;

  const eventTime = payload?.detectedAt || payload?.minute || new Date().toISOString();

  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    emote: normalizedEmote,
    count,
    total,
    ratio,
    intensity: Number(payload?.intensity ?? Math.min(1, ratio * 2)),
    time: eventTime,
    significant: ratio >= threshold.value,
  };
}

function updateCharts(moment) {
  chartData.line.push({
    label: new Date(moment.time).toLocaleTimeString(),
    value: moment.count,
  });

  if (chartData.line.length > 26) chartData.line.shift();

  const existing = chartData.bar.find((entry) => entry.emote === moment.emote);
  if (existing) existing.value += moment.count;

  chartData.bar.sort((a, b) => b.value - a.value);
}

function spawnFloatingEmotes(emote) {
  const count = 10 + Math.floor(Math.random() * 16);
  const now = Date.now();

  floatingParticles.value = Array.from({ length: count }).map((_, index) => ({
    id: `${now}-${index}`,
    emote,
    left: `${18 + Math.random() * 64}%`,
    top: `${8 + Math.random() * 56}%`,
    size: `${24 + Math.random() * 24}px`,
    duration: `${1.8 + Math.random() * 1.2}s`,
    delay: `${Math.random() * 0.35}s`,
  }));

  setTimeout(() => {
    if (floatingParticles.value.length && floatingParticles.value[0]?.id.startsWith(String(now))) {
      floatingParticles.value = [];
    }
  }, 3400);
}

function processMessage(data) {
  if (data.type === "ping") {
    lastPing.value = new Date(data.timestamp).toLocaleTimeString();
    return;
  }

  if (data.type === "welcome") {
    lastPing.value = new Date(data.timestamp).toLocaleTimeString();
    return;
  }

  if (data.type !== "significant-moment") return;

  const payload = data.payload || data;
  const moment = normalizeMoment(payload);
  if (!moment) return;

  latestMoment.value = moment;
  moments.value.unshift(moment);
  if (moments.value.length > 140) moments.value.pop();

  totalEmotes.value += moment.count;
  updateCharts(moment);

  if (moment.significant) spawnFloatingEmotes(moment.emote);
}

async function refreshStats() {
  try {
    const response = await fetch("/api/stats");
    if (!response.ok) return;
    const incoming = await response.json();
    totalEmotes.value = Math.max(totalEmotes.value, Number(incoming.totalRaw || 0));
  } catch {
    // Keep current client values when stats endpoint is unavailable.
  }
}

async function refreshThreshold() {
  try {
    const response = await fetch("/api/settings/threshold");
    if (!response.ok) return;
    const incoming = await response.json();
    if (typeof incoming.threshold === "number") threshold.value = incoming.threshold;
  } catch {
    // Keep threshold from local state.
  }
}

onMounted(async () => {
  await Promise.all([refreshStats(), refreshThreshold()]);
  statsTimer = setInterval(refreshStats, 3000);
  thresholdTimer = setInterval(refreshThreshold, 5000);
});


onBeforeUnmount(() => {
  clearInterval(statsTimer);
  clearInterval(thresholdTimer);
});
</script>

<template>
  <div class="app-shell">
    <Navbar :status="connectionStatus" :active-tab="activeTab" @change-tab="activeTab = $event" />

    <main class="content" v-if="activeTab === 'live'">
      <section class="live-layout">
        <section class="dashboard-stack">
          <HeroMomentCard :moment="latestMoment" />

          <StatsCards
            :total-emotes="totalEmotes"
            :moments-detected="momentsDetected"
            :threshold="threshold"
            :active-emotes-count="activeEmotes.length"
          />

          <section class="chart-grid">
            <LineChart :points="chartData.line" />
            <BarChart :bars="chartData.bar" />
          </section>

          <TimelineList :items="moments" :threshold="threshold" />
        </section>

        <LiveStreamPreview :moment="latestMoment" :video-src="liveVideoPath" />
      </section>
      <RawEmoteTicker :raw-emotes="rawEmotes" />
      <FloatingEmotes :particles="floatingParticles" />
    </main>

    <main class="content" v-else-if="activeTab === 'settings'">
      <section class="single-card">
        <SettingsPanel :api="api" :allowed-emotes="ALLOWED_EMOTES" />
      </section>
    </main>

    <main class="content" v-else-if="activeTab === 'architecture'">
      <section class="single-card glass-panel">
        <ArchDiagram />
      </section>
    </main>

    <main class="content" v-else>
      <section class="single-card glass-panel">
        <h2>Debug</h2>
        <p>Connection: <strong>{{ connectionStatus }}</strong> Last ping: <strong>{{ lastPing }}</strong></p>
        <pre>{{ JSON.stringify(debugEvents, null, 2) }}</pre>
      </section>
    </main>
  </div>
</template>
