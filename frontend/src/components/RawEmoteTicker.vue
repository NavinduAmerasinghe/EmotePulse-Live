<script setup>
defineProps({
  rawEmotes: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <section class="ticker-wrap">
    <h3 class="ticker-title">Live emote feed</h3>
    <div v-if="rawEmotes.length === 0" class="ticker-empty">
      Waiting for emotes…
    </div>
    <ul v-else class="ticker-list">
      <li
        v-for="item in rawEmotes.slice(0, 20)"
        :key="item.id"
        class="ticker-item"
      >
        <span class="ticker-emote">{{ item.emote }}</span>
        <span class="ticker-time">{{ new Date(item.timestamp).toLocaleTimeString() }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.ticker-wrap {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1rem 1.2rem;
  background: rgba(255, 255, 255, 0.03);
  max-height: 280px;
  overflow: hidden;
}
.ticker-title {
  font-size: 0.85rem;
  opacity: 0.55;
  margin: 0 0 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.ticker-empty {
  font-size: 0.8rem;
  opacity: 0.4;
  text-align: center;
  padding: 1rem 0;
}
.ticker-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ticker-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  animation: slide-in 0.2s ease;
}
.ticker-emote {
  font-size: 1.2rem;
}
.ticker-time {
  font-size: 0.75rem;
  opacity: 0.45;
  font-variant-numeric: tabular-nums;
}
@keyframes slide-in {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>