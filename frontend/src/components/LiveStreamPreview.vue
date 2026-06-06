<script setup>
import { onBeforeUnmount, ref, watch } from "vue";
import brandLogo from "../assets/logo.png";

const props = defineProps({
  moment: { type: Object, default: null },
  videoSrc: { type: String, default: "/live-video" },
});

const viewers = ref(1248);
const overlayEmote = ref("");
const overlayToken = ref(0);

let hideOverlayTimer = null;

watch(
  () => props.moment?.id,
  () => {
    if (!props.moment?.significant || !props.moment?.emote) return;

    viewers.value = Math.max(120, viewers.value + Math.floor(Math.random() * 31) - 10);
    overlayEmote.value = props.moment.emote;
    overlayToken.value += 1;

    clearTimeout(hideOverlayTimer);
    hideOverlayTimer = setTimeout(() => {
      overlayEmote.value = "";
    }, 1400);
  },
);

onBeforeUnmount(() => {
  clearTimeout(hideOverlayTimer);
});
</script>

<template>
  <aside class="live-preview card">
    <header class="preview-head">
      <span class="live-badge">LIVE</span>
      <span class="viewer-count">{{ viewers.toLocaleString() }} viewers</span>
    </header>

    <div class="video-frame" aria-label="Live event preview stream">
      <video class="stream-video" :src="videoSrc" autoplay muted loop playsinline preload="metadata"></video>

      <div class="video-overlay">
        <h3>Live Event Preview</h3>
        <p>Audience reactions are analyzed in real time</p>
      </div>

      <div v-if="overlayEmote" :key="overlayToken" class="moment-burst">
        {{ overlayEmote }}
      </div>
    </div>

    <div class="preview-brand">
      <img :src="brandLogo" alt="NPW logo" class="preview-logo" />
      <span class="preview-brand-text">NPW - EmotePulse Live</span>
    </div>
  </aside>
</template>

<style scoped>
.live-preview {
  padding: 0.9rem;
  position: sticky;
  top: 0.85rem;
}

.preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.7rem;
}

.live-badge {
  background: #ef233c;
  color: #fff;
  border: 1px solid rgba(255, 168, 176, 0.5);
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 0.24rem 0.55rem;
}

.viewer-count {
  font-size: 0.8rem;
  color: #e4eeff;
  font-weight: 600;
}

.video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background:
    radial-gradient(30rem 18rem at 80% 10%, rgba(138, 80, 255, 0.22), transparent 55%),
    radial-gradient(25rem 15rem at 10% 100%, rgba(35, 160, 255, 0.16), transparent 60%),
    linear-gradient(180deg, #0a0f1e 0%, #050811 100%);
}

.stream-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.66) saturate(1.05);
}

.video-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0.85rem 0.9rem;
  background: linear-gradient(180deg, transparent 0%, rgba(3, 7, 16, 0.88) 60%);
}

.video-overlay h3 {
  margin: 0;
  font-size: 0.98rem;
}

.video-overlay p {
  margin: 0.3rem 0 0;
  color: #aeb8cc;
  font-size: 0.78rem;
}

.moment-burst {
  position: absolute;
  left: 50%;
  bottom: 38%;
  transform: translateX(-50%);
  font-size: 2.4rem;
  filter: drop-shadow(0 0 14px rgba(153, 206, 255, 0.55));
  animation: burst-float 1.25s ease-out forwards;
}

.preview-brand {
  margin-top: 0.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.65rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(12, 22, 44, 0.85), rgba(8, 15, 31, 0.9));
}

.preview-logo {
  width: 88px;
  height: 88px;
  border-radius: 18px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(75, 150, 255, 0.38);
}

.preview-brand-text {
  color: #dbe7ff;
  font-size: 0.84rem;
  font-weight: 700;
  text-align: center;
}

@keyframes burst-float {
  0% {
    opacity: 0;
    transform: translate(-50%, 24px) scale(0.68);
  }

  18% {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }

  100% {
    opacity: 0;
    transform: translate(-50%, -72px) scale(1.1);
  }
}

@media (max-width: 980px) {
  .live-preview {
    position: static;
  }

  .video-frame {
    aspect-ratio: 16 / 10;
  }
}
</style>
