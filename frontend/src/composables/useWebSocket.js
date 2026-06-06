// useWebSocket.js
// Reactive WebSocket composable with auto-reconnect.
// Handles: significant-moment, raw-emote, ping, welcome message types.

import { ref, onMounted, onBeforeUnmount } from "vue";

export function useWebSocket(url) {
  const status = ref("connecting");
  const lastPing = ref(null);
  const moments = ref([]);
  const rawEmotes = ref([]);
  let ws = null;
  let reconnectTimer = null;
  let stopped = false;
  let id = 0;

  function connect() {
    status.value = "connecting";
    try {
      ws = new WebSocket(url);
    } catch (e) {
      console.error("[frontend] WebSocket connect failed:", e);
      status.value = "closed";
      scheduleReconnect();
      return;
    }

    ws.onopen = () => {
      status.value = "connected";
      console.log(`[frontend] WebSocket connected: ${url}`);
    };
    ws.onclose = () => {
      status.value = "disconnected";
      scheduleReconnect();
    };
    ws.onerror = () => {
      try { ws.close(); } catch {}
    };
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === "significant-moment") {
          moments.value.unshift({ id: ++id, payload: msg.payload });
          if (moments.value.length > 100) moments.value.pop();
        } else if (msg.type === "raw-emote") {
          rawEmotes.value.unshift({
            id: ++id,
            emote: msg.payload.emote,
            timestamp: msg.payload.timestamp,
          });
          if (rawEmotes.value.length > 50) rawEmotes.value.pop();
        } else if (msg.type === "ping") {
          lastPing.value = new Date(msg.timestamp).toLocaleTimeString();
        } else if (msg.type === "welcome") {
          lastPing.value = "connected";
        }
      } catch {}
    };
  }

  function scheduleReconnect() {
    if (stopped) return;
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connect, 2000);
  }

  function clear() {
    moments.value = [];
    rawEmotes.value = [];
  }

  onMounted(connect);
  onBeforeUnmount(() => {
    stopped = true;
    clearTimeout(reconnectTimer);
    try { ws && ws.close(); } catch {}
  });

  return { status, lastPing, moments, rawEmotes, clear };
}