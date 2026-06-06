import { RABBIT_URL, PORT, AGG_EXCHANGE, RAW_EXCHANGE } from "./src/config.js";
import { startWebSocketServer } from "./src/websocket.js";
import { startRabbitConsumer, startRawConsumer } from "./src/rabbitmq.js";

console.log(`[server-a] RabbitMQ URL: ${RABBIT_URL}`);

const { broadcast } = startWebSocketServer(PORT);

startRabbitConsumer({
  rabbitUrl: RABBIT_URL,
  exchange: AGG_EXCHANGE,
  broadcast,
}).catch((err) => {
  console.error("[server-a] consumer fatal:", err);
  process.exit(1);
});

startRawConsumer({
  rabbitUrl: RABBIT_URL,
  exchange: RAW_EXCHANGE,
  broadcast,
}).catch((err) => {
  console.error("[server-a] raw consumer fatal:", err);
  process.exit(1);
});