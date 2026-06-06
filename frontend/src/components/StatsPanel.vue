<script setup>
defineProps({
  stats: { type: Object, default: null },
  lastMoment: { type: Object, default: null },
});
</script>

<template>
  <section class="card">
    <h2>Pipeline Stats</h2>
    <div v-if="stats" style="display:grid; grid-template-columns: 1fr 1fr; gap: 12px;">
      <div>
        <div class="muted" style="font-size:11px; text-transform:uppercase;">Raw msgs</div>
        <div style="font-size:22px; font-weight:700;">{{ stats.totalRaw }}</div>
      </div>
      <div>
        <div class="muted" style="font-size:11px; text-transform:uppercase;">Aggregations</div>
        <div style="font-size:22px; font-weight:700;">{{ stats.totalAggregations }}</div>
      </div>
      <div>
        <div class="muted" style="font-size:11px; text-transform:uppercase;">Significant</div>
        <div style="font-size:22px; font-weight:700; color: var(--primary-glow);">{{ stats.totalSignificant }}</div>
      </div>
      <div>
        <div class="muted" style="font-size:11px; text-transform:uppercase;">Started</div>
        <div style="font-size:12px;">{{ new Date(stats.startedAt).toLocaleTimeString() }}</div>
      </div>
    </div>
    <div v-else class="muted">Loading stats…</div>

    <div v-if="lastMoment" style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
      <div class="muted" style="font-size:11px; text-transform:uppercase;">Last moment</div>
      <div style="margin-top:4px;">
        <strong>{{ lastMoment.payload.emote }}</strong>
        <span class="muted"> · {{ Math.round(lastMoment.payload.ratio * 100) }}%</span>
      </div>
    </div>
  </section>
</template>
