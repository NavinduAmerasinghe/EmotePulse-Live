<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  threshold: {
    type: Number,
    default: 0.4,
  },
});

function fmt(ts) {
  if (!ts) return "--:--:--";
  return new Date(ts).toLocaleTimeString();
}
</script>

<template>
  <section class="timeline-card glass-panel">
    <header>Recent Timeline</header>

    <ul v-if="items.length" class="timeline-list">
      <li v-for="item in items" :key="item.id" class="timeline-row">
        <div class="row-left">
          <span class="emote">{{ item.emote }}</span>
          <div>
            <div class="time-row">
              <strong>{{ fmt(item.time) }}</strong>
              <span v-if="item.ratio >= threshold" class="significant-chip">Significant</span>
            </div>
            <p>
              Count: {{ item.count }}
              Ratio: {{ (item.ratio * 100).toFixed(1) }}%
              Intensity: {{ item.intensity.toFixed(2) }}
            </p>
          </div>
        </div>
        <span class="bullet"></span>
      </li>
    </ul>

    <div v-else class="empty">No events yet. Waiting for stream data...</div>
  </section>
</template>

<style scoped>
.timeline-card {
  padding: 0.95rem;
}

header {
  color: var(--text-dim);
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 0.55rem;
}

.timeline-list {
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 340px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.58rem;
}

.timeline-row {
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 16, 34, 0.65);
  padding: 0.68rem 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.row-left {
  display: flex;
  align-items: center;
  gap: 0.58rem;
}

.emote {
  font-size: 1.35rem;
}

.time-row {
  display: flex;
  align-items: center;
  gap: 0.42rem;
}

.time-row strong {
  font-size: 0.84rem;
}

.significant-chip {
  border-radius: 999px;
  padding: 0.08rem 0.46rem;
  font-size: 0.68rem;
  font-weight: 700;
  color: #ffd170;
  border: 1px solid rgba(255, 186, 52, 0.42);
  background: rgba(130, 82, 18, 0.32);
}

p {
  margin: 0.16rem 0 0;
  font-size: 0.76rem;
  color: var(--text-dim);
}

.bullet {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffca29;
  box-shadow: 0 0 9px #ffca29;
}

.empty {
  min-height: 120px;
  display: grid;
  place-items: center;
  color: var(--text-dim);
  text-align: center;
}
</style>
