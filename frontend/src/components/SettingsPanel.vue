<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  api: { type: Object, required: true },
  allowedEmotes: {
    type: Array,
    default: () => ["😀", "😡", "😮", "😂", "👍"],
  },
});

const interval = ref(10);
const threshold = ref(0.15);
const saving = ref(false);
const message = ref("");
const allowedDisplay = computed(() => props.allowedEmotes.join(" "));

async function load() {
  try {
    const s = await props.api.getAll();
    interval.value = s.interval;
    threshold.value = s.threshold;
  } catch (e) {
    message.value = "Failed to load settings";
  }
}
load();

async function save() {
  saving.value = true;
  message.value = "";
  try {
    await props.api.setInterval(Number(interval.value));
    await props.api.setThreshold(Number(threshold.value));
    await props.api.setAllowedEmotes(props.allowedEmotes);
    message.value = "Saved ✓";
  } catch (e) {
    message.value = e.message || "Save failed";
  } finally {
    saving.value = false;
    setTimeout(() => (message.value = ""), 2500);
  }
}
</script>

<template>
  <section class="card">
    <h2>Runtime Settings</h2>

    <label class="muted" style="font-size:12px;">Interval (msgs before analysis)</label>
    <input class="input" type="number" min="1" max="10000" v-model="interval" style="margin:6px 0 12px;" />

    <label class="muted" style="font-size:12px;">Threshold (0–1)</label>
    <input class="input" type="number" step="0.05" min="0.05" max="0.95" v-model="threshold" style="margin:6px 0 12px;" />

    <label class="muted" style="font-size:12px;">Allowed emotes</label>
    <div class="allowed-emotes">{{ allowedDisplay }}</div>

    <div class="row" style="justify-content: space-between;">
      <button class="btn" :disabled="saving" @click="save">
        {{ saving ? "Saving…" : "Save settings" }}
      </button>
      <span class="muted">{{ message }}</span>
    </div>
  </section>
</template>

<style scoped>
.allowed-emotes {
  margin: 6px 0 14px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(7, 14, 31, 0.85);
  font-size: 1.4rem;
  letter-spacing: 0.15rem;
}
</style>
