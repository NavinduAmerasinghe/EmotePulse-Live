<script setup>
defineProps({
  totalEmotes: { type: Number, default: 0 },
  momentsDetected: { type: Number, default: 0 },
  threshold: { type: Number, default: 0.4 },
  activeEmotesCount: { type: Number, default: 0 },
});

const cardData = [
  { key: "total", label: "Total Emotes Processed", icon: "~" },
  { key: "moments", label: "Moments Detected", icon: "^" },
  { key: "threshold", label: "Current Threshold", icon: "◎" },
  { key: "active", label: "Active Emotes", icon: "#" },
];
</script>

<template>
  <section class="stats-grid">
    <article class="metric-card glass-panel total">
      <header>
        <span>{{ cardData[0].label }}</span>
        <span class="icon">{{ cardData[0].icon }}</span>
      </header>
      <strong>{{ totalEmotes }}</strong>
    </article>

    <article class="metric-card glass-panel moments">
      <header>
        <span>{{ cardData[1].label }}</span>
        <span class="icon">{{ cardData[1].icon }}</span>
      </header>
      <strong>{{ momentsDetected }}</strong>
    </article>

    <article class="metric-card glass-panel threshold">
      <header>
        <span>{{ cardData[2].label }}</span>
        <span class="icon">{{ cardData[2].icon }}</span>
      </header>
      <strong>{{ Math.round(threshold * 100) }}%</strong>
    </article>

    <article class="metric-card glass-panel active">
      <header>
        <span>{{ cardData[3].label }}</span>
        <span class="icon">{{ cardData[3].icon }}</span>
      </header>
      <strong>{{ activeEmotesCount }}</strong>
    </article>
  </section>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.metric-card {
  padding: 0.9rem;
  border-radius: 14px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 28px rgba(9, 12, 28, 0.35);
}

.metric-card header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-dim);
  font-size: 0.76rem;
  margin-bottom: 0.4rem;
}

.metric-card strong {
  font-size: 1.45rem;
  color: #ffffff;
}

.icon {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  font-size: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(12, 22, 43, 0.55);
}

.total { background: linear-gradient(140deg, rgba(122, 42, 175, 0.62), rgba(76, 56, 156, 0.4)); }
.moments { background: linear-gradient(140deg, rgba(30, 120, 174, 0.6), rgba(37, 96, 142, 0.35)); }
.threshold { background: linear-gradient(140deg, rgba(173, 103, 51, 0.62), rgba(130, 72, 39, 0.35)); }
.active { background: linear-gradient(140deg, rgba(45, 52, 91, 0.75), rgba(16, 22, 52, 0.55)); }

@media (max-width: 980px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
