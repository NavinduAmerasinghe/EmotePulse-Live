<script setup>
defineProps({
  particles: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <div class="floating-layer" aria-hidden="true">
    <span
      v-for="particle in particles"
      :key="particle.id"
      class="floating-emote"
      :style="{
        left: particle.left,
        top: particle.top,
        fontSize: particle.size,
        animationDuration: particle.duration,
        animationDelay: particle.delay,
      }"
    >
      {{ particle.emote }}
    </span>
  </div>
</template>

<style scoped>
.floating-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.floating-emote {
  position: absolute;
  opacity: 0;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.3));
  animation-name: floatUp;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
  will-change: transform, opacity;
}

@keyframes floatUp {
  0% {
    transform: translateY(0) scale(0.6) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
    transform: translateY(-20px) scale(1.1) rotate(8deg);
  }
  100% {
    transform: translateY(-260px) scale(1.4) rotate(30deg);
    opacity: 0;
  }
}
</style>
