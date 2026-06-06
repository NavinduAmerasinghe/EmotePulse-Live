export const RABBIT_URL = process.env.RABBIT_URL || "amqp://localhost:5672";
export const PORT = Number(process.env.PORT || 3000);
export const AGG_EXCHANGE = "aggregated-emote-data";
export const RAW_EXCHANGE = "raw-emote-data";