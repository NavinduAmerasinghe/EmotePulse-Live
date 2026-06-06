import amqp from "amqplib";
import { RABBIT_URL, RAW_EXCHANGE, AGG_EXCHANGE } from "./config.js";
import { settings } from "./state.js";
import { analyzeRawEmote, setPublishChannel } from "./analytics.js";

async function connectWithRetry(url, attempts = 30) {
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const connection = await amqp.connect(url);
      console.log(`[server-b] connected to RabbitMQ at ${url}`);
      return connection;
    } catch (err) {
      console.log(`[server-b] RabbitMQ not ready (${i}/${attempts}): ${err.message}`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("RabbitMQ unreachable");
}

export async function startRabbitMq() {
  console.log(`[server-b] RabbitMQ URL: ${RABBIT_URL}`);

  const connection = await connectWithRetry(RABBIT_URL);
  const channel = await connection.createChannel();

  setPublishChannel(channel);

  await channel.assertExchange(RAW_EXCHANGE, "fanout", { durable: false });
  await channel.assertExchange(AGG_EXCHANGE, "fanout", { durable: false });

  const queue = await channel.assertQueue("", { exclusive: true });
  await channel.bindQueue(queue.queue, RAW_EXCHANGE, "");

  console.log(`[server-b] consuming raw-emote-data on queue ${queue.queue}`);

  channel.consume(
    queue.queue,
    (msg) => {
      if (!msg) return;

      try {
        const data = JSON.parse(msg.content.toString());
        if (!data.emote || !data.timestamp) return;

        console.log(`[server-b] raw consumed emote=${data.emote} ts=${data.timestamp}`);

        if (!settings.allowedEmotes.includes(data.emote)) return;
        analyzeRawEmote(data);
      } catch (error) {
        console.error("[server-b] bad raw msg:", error);
      }
    },
    { noAck: true },
  );
}
