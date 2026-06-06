import { RABBIT_URL, EXCHANGE, TICK_MS } from "./src/config.js";
import { pickEmote } from "./src/emotes.js";
import { startPublisher } from "./src/rabbitmq.js";

console.log(`[generator] RabbitMQ URL: ${RABBIT_URL}`);

async function main() {
  const channel = await startPublisher({ rabbitUrl: RABBIT_URL, exchange: EXCHANGE });

  console.log(`[generator] publishing emotes to '${EXCHANGE}' every ${TICK_MS}ms`);

  setInterval(() => {
    const emote = pickEmote();
    const isBurst = Math.random() < 0.2; 
    const count = isBurst ? 5 + Math.floor(Math.random() * 21) : 1;

    for (let i = 0; i < count; i += 1) {
      const payload = { emote, timestamp: new Date().toISOString() };
      channel.publish(EXCHANGE, "", Buffer.from(JSON.stringify(payload)));
    }

    if (isBurst) {
      console.log(`[generator] BURST ${count}x ${emote}`);
    }
  }, TICK_MS);

  process.on("SIGINT", async () => {
    await channel.close();
    process.exit(0);
  });
}

main().catch((err) => {
  console.error("[generator] fatal:", err);
  process.exit(1);
});
