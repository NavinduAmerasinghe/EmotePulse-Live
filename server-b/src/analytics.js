import { AGG_EXCHANGE } from "./config.js";
import { settings, stats } from "./state.js";

const buffer = [];
let publishChannel = null;

export function setPublishChannel(channel) {
  publishChannel = channel;
}

export function analyzeRawEmote(data) {
  buffer.push(data);
  stats.totalRaw += 1;

  if (buffer.length >= settings.interval) {
    analyzeAndPublish();
  }
}

export function analyzeAndPublish() {
  const batch = buffer.splice(0, buffer.length);
  if (batch.length === 0) return;

  stats.totalAggregations += 1;

  const groups = new Map();
  for (const item of batch) {
    const minute = item.timestamp.slice(0, 16) + ":00.000Z";
    if (!groups.has(minute)) groups.set(minute, new Map());

    const emoteCounts = groups.get(minute);
    emoteCounts.set(item.emote, (emoteCounts.get(item.emote) || 0) + 1);
  }

  for (const [minute, counts] of groups.entries()) {
    const total = Array.from(counts.values()).reduce((sum, value) => sum + value, 0);

    for (const [emote, count] of counts.entries()) {
      const ratio = count / total;
      if (ratio <= settings.threshold) continue;

      const normalizedRatio = Number(ratio.toFixed(3));
      const intensity = Number(Math.min(1, ratio * 2).toFixed(3));
      const moment = {
        type: "significant-moment",
        emote,
        count,
        total,
        ratio: normalizedRatio,
        intensity,
        minute,
        detectedAt: new Date().toISOString(),
      };

      stats.totalSignificant += 1;
      console.log(
        `[server-b] SIGNIFICANT published emote=${emote} ratio=${moment.ratio} intensity=${moment.intensity} (${count}/${total}) @ ${minute}`,
      );

      if (publishChannel) {
        publishChannel.publish(AGG_EXCHANGE, "", Buffer.from(JSON.stringify(moment)));
      }
    }
  }
}
