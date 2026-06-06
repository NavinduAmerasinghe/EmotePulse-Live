export const DEFAULT_ALLOWED_EMOTES = ["😀", "😡", "😮", "😂", "👍"];

export const settings = {
  interval: 10,
  threshold: 0.15,
  allowedEmotes: [...DEFAULT_ALLOWED_EMOTES],
};

export const stats = {
  totalRaw: 0,
  totalAggregations: 0,
  totalSignificant: 0,
  startedAt: new Date().toISOString(),
};
