<script setup>
defineProps({
  status: { type: String, required: true },
  totalMoments: { type: Number, default: 0 },
  lastPing: { type: String, default: null },
});

const statusClass = (s) =>
  s === "open" ? "ok" : s === "connecting" ? "warn" : "err";
const statusLabel = (s) =>
  s === "open" ? "Live" : s === "connecting" ? "Connecting…" : "Disconnected";
</script>

<template>
  <header class="card" style="display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;">
    <div>
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="width:42px;height:42px;border-radius:12px;background:var(--gradient);display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:var(--shadow-glow);">
          ⚡
        </div>
        <div>
          <h1 style="margin:0;font-size:22px;letter-spacing:-0.01em;">Emote Pulse</h1>
          <p class="muted" style="margin:2px 0 0;">Realtime analytics for chat emote bursts</p>
        </div>
      </div>
    </div>

    <div style="display:flex; gap: 10px; align-items:center; flex-wrap: wrap;">
      <span :class="['badge', statusClass(status)]">
        <span class="dot live"></span>{{ statusLabel(status) }}
      </span>
      <span class="badge">🔥 {{ totalMoments }} moments</span>
      <span v-if="lastPing" class="muted">last ping {{ lastPing }}</span>
    </div>
  </header>
</template>
