import { app } from "./src/app.js";
import { PORT } from "./src/config.js";
import { startRabbitMq } from "./src/rabbitmq.js";

app.listen(PORT, () =>
  console.log(`[server-b] REST API listening on :${PORT}`),
);

startRabbitMq().catch((err) => {
  console.error("[server-b] messaging fatal:", err);
  process.exit(1);
});
