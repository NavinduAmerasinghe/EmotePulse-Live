<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  trigger: {
    type: Object,
    default: null,
  },
});

const particles = ref([]);
let cleanupTimer = null;

function emitBurst() {
  if (!props.trigger?.emote) return;

  const amount = 14 + Math.round((props.trigger.intensity || 0.4) * 10);
  const now = Date.now();

  particles.value = Array.from({ length: amount }).map((_, index) => ({
    id: `${now}-${index}`,
    emote: props.trigger.emote,
    left: `${6 + Math.random() * 88}%`,
    size: `${28 + Math.random() * 30}px`,
    duration: `${1.8 + Math.random() * 1.1}s`,
    delay: `${Math.random() * 0.35}s`,
    drift: `${-35 + Math.random() * 70}px`,
  }));

  clearTimeout(cleanupTimer);
  cleanupTimer = setTimeout(() => {
    particles.value = [];
  }, 3200);
}

watch(
  () => props.trigger?.key,
  () => emitBurst(),
);
</script>

<template>
  <div class="overlay" aria-hidden="true">
    <span
      v-for="item in particles"
      :key="item.id"
      class="particle"
      :style="{
        left: item.left,
        fontSize: item.size,
        animationDuration: item.duration,
        animationDelay: item.delay,
        '--drift': item.drift,
      }"
    >
      {{ item.emote }}
    </span>
  </div>
</template>

<style scoped>
.overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  bottom: 16px;
  opacity: 0;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.33));
  animation-name: burstFloat;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
}

@keyframes burstFloat {
  0% {
    transform: translate(0, 0) scale(0.5);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  100% {
    transform: translate(var(--drift), -300px) scale(1.06);
    opacity: 0;
  }
}
</style>
