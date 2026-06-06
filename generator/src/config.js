export const RABBIT_URL = process.env.RABBIT_URL || "amqp://localhost:5672";
export const EXCHANGE = "raw-emote-data";
export const TICK_MS = Number(process.env.TICK_MS || 500);
