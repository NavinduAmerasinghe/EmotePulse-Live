import amqp from "amqplib";

async function connectWithRetry(url, attempts = 30) {
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const connection = await amqp.connect(url);
      console.log(`[server-a] connected to RabbitMQ at ${url}`);
      return connection;
    } catch (err) {
      console.log(`[server-a] RabbitMQ not ready (${i}/${attempts}): ${err.message}`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("RabbitMQ unreachable");
}

export async function startRabbitConsumer({ rabbitUrl, exchange, broadcast }) {
  const connection = await connectWithRetry(rabbitUrl);
  const channel = await connection.createChannel();

  await channel.assertExchange(exchange, "fanout", { durable: false });

  const queue = await channel.assertQueue("", { exclusive: true });
  await channel.bindQueue(queue.queue, exchange, "");

  console.log(`[server-a] consuming ${exchange} on ${queue.queue}`);

  channel.consume(
    queue.queue,
    (msg) => {
      if (!msg) return;

      try {
        const moment = JSON.parse(msg.content.toString());
        broadcast({ type: "significant-moment", payload: moment });
      } catch (err) {
        console.error("[server-a] bad agg msg:", err);
      }
    },
    { noAck: true },
  );
}

export async function startRawConsumer({ rabbitUrl, exchange, broadcast }) {
  const connection = await connectWithRetry(rabbitUrl);
  const channel = await connection.createChannel();

  await channel.assertExchange(exchange, "fanout", { durable: false });

  const queue = await channel.assertQueue("", { exclusive: true });
  await channel.bindQueue(queue.queue, exchange, "");

  console.log(`[server-a] consuming raw ${exchange} on ${queue.queue}`);

  channel.consume(
    queue.queue,
    (msg) => {
      if (!msg) return;

      try {
        const raw = JSON.parse(msg.content.toString());
        broadcast({ type: "raw-emote", payload: raw });
      } catch (err) {
        console.error("[server-a] bad raw msg:", err);
      }
    },
    { noAck: true },
  );
}