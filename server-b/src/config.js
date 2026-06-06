export const PORT = Number(process.env.PORT || 4000);
export const RABBIT_URL = process.env.RABBIT_URL || "amqp://localhost:5672";
export const RAW_EXCHANGE = "raw-emote-data";
export const AGG_EXCHANGE = "aggregated-emote-data";
