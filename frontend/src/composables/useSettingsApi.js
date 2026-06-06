// useSettingsApi.js
// Thin async wrapper around the server-b REST API exposed via Nginx /api.

export function useSettingsApi(base = "/api") {
  async function jsonOrThrow(res) {
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  return {
    async getAll() {
      return jsonOrThrow(await fetch(`${base}/settings`));
    },
    async getInterval() {
      return jsonOrThrow(await fetch(`${base}/settings/interval`));
    },
    async setInterval(interval) {
      return jsonOrThrow(
        await fetch(`${base}/settings/interval`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ interval }),
        }),
      );
    },
    async getThreshold() {
      return jsonOrThrow(await fetch(`${base}/settings/threshold`));
    },
    async setThreshold(threshold) {
      return jsonOrThrow(
        await fetch(`${base}/settings/threshold`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ threshold }),
        }),
      );
    },
    async getAllowedEmotes() {
      return jsonOrThrow(await fetch(`${base}/settings/allowed-emotes`));
    },
    async setAllowedEmotes(allowedEmotes) {
      return jsonOrThrow(
        await fetch(`${base}/settings/allowed-emotes`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ allowedEmotes }),
        }),
      );
    },
  };
}
