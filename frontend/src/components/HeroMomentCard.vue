<script setup>
import { computed } from "vue";

const props = defineProps({
  moment: { type: Object, default: null },
});

const ratioPct = computed(() => {
  if (!props.moment) return 0;
  return Math.round((props.moment.ratio || 0) * 1000) / 10;
});

const intensityPct = computed(() => {
  if (!props.moment) return 0;
  return Math.max(0, Math.min(100, Math.round((props.moment.intensity || 0) * 100)));
});

const displayTime = computed(() => {
  if (!props.moment?.time) return "--:--:--";
  return new Date(props.moment.time).toLocaleTimeString();
});
</script>

<template>
  <section class="hero-card glass-panel">
    <div class="hero-heading">
      <span class="chip">Latest Significant Moment</span>
      <span class="timestamp">{{ displayTime }}</span>
    </div>

    <div v-if="moment" class="hero-content">
      <div class="emote-display">{{ moment.emote }}</div>
      <div class="metrics">
        <div class="metric-row">
          <span>Significance Ratio</span>
          <strong>{{ ratioPct }}%</strong>
        </div>

        <div class="metric-row">
          <span>Burst Intensity</span>
          <strong>{{ (moment.intensity || 0).toFixed(2) }}</strong>
        </div>

        <div class="progress-track">
          <div class="progress-fill" :style="{ width: `${intensityPct}%` }"></div>
        </div>

        <div class="metric-row count-row">
          <span>Emote Count</span>
          <strong>{{ moment.count }}</strong>
        </div>
      </div>
    </div>

    <div v-else class="hero-placeholder">
      Waiting for the first significant moment from the live stream.
    </div>
  </section>
</template>

<style scoped>
.hero-card {
  padding: 1.2rem;
  border: 1px solid rgba(255, 164, 77, 0.35);
  background: linear-gradient(145deg, rgba(126, 56, 173, 0.48), rgba(63, 139, 201, 0.3));
}

.hero-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.9rem;
}

.chip {
  display: inline-flex;
  border-radius: 999px;
  background: rgba(255, 167, 43, 0.24);
  border: 1px solid rgba(255, 170, 52, 0.45);
  color: #ffd87d;
  padding: 0.22rem 0.62rem;
  font-size: 0.77rem;
  font-weight: 700;
}

.timestamp {
  color: var(--text-dim);
  font-size: 0.82rem;
}

.hero-content {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 1.2rem;
  align-items: center;
}

.emote-display {
  width: 90px;
  height: 90px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-size: 2.2rem;
  background: radial-gradient(circle at 35% 30%, #ffd4c6, #ea4f70 68%);
  box-shadow: 0 16px 34px rgba(208, 73, 109, 0.42);
}

.metrics {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.metric-row {
  display: flex;
  justify-content: space-between;
  color: var(--text-dim);
  font-size: 0.86rem;
}

.metric-row strong {
  color: var(--text-main);
}

.progress-track {
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.15);
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ffcb45, #ff7a00);
  transition: width 0.45s ease;
}

.count-row {
  padding-top: 0.2rem;
}

.hero-placeholder {
  min-height: 114px;
  display: grid;
  place-items: center;
  color: var(--text-dim);
  text-align: center;
}

@media (max-width: 700px) {
  .hero-content {
    grid-template-columns: 1fr;
    justify-items: start;
  }
}
</style>
