<script setup>
import EmoteBurst from "./EmoteBurst.vue";
defineProps({ moments: { type: Array, required: true } });
defineEmits(["clear"]);

function fmt(t) {
  try { return new Date(t).toLocaleTimeString(); } catch { return t; }
}
</script>

<template>
  <section class="card" style="min-height: 520px;">
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <h2>Live Significant Moments</h2>
      <button class="btn" style="padding:6px 12px;font-size:12px;" @click="$emit('clear')">Clear</button>
    </div>

    <div v-if="moments.length === 0" class="muted" style="text-align:center; padding: 60px 0;">
      Waiting for the first significant moment…
      <div style="margin-top:8px; font-size:12px;">Bursts appear here as they are detected.</div>
    </div>

    <ul v-else style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:10px; max-height: 560px; overflow:auto;">
      <li
        v-for="m in moments"
        :key="m.id"
        class="pop-in"
        style="display:flex; align-items:center; gap:14px; padding:12px 14px; border:1px solid var(--border); border-radius:12px; background:#0f1320;"
      >
        <EmoteBurst :emote="m.payload.emote" :ratio="m.payload.ratio" />
        <div style="flex:1;">
          <div style="font-weight:600;">
            {{ m.payload.emote }}
            <span class="muted" style="font-weight:400;">
              · {{ m.payload.count }}/{{ m.payload.total }} ({{ Math.round(m.payload.ratio * 100) }}%)
            </span>
          </div>
          <div class="muted" style="font-size:12px;">
            minute {{ fmt(m.payload.minute) }} · detected {{ fmt(m.payload.detectedAt) }}
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
