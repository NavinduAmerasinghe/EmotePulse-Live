import amqp from "amqplib";

async function connectWithRetry(url, attempts = 30) {
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const connection = await amqp.connect(url);
      console.log(`[generator] connected to RabbitMQ at ${url}`);
      return connection;
    } catch (err) {
      console.log(`[generator] RabbitMQ not ready (attempt ${i}/${attempts}): ${err.message}`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("Could not connect to RabbitMQ after multiple attempts");
}

export async function startPublisher({ rabbitUrl, exchange }) {
  const connection = await connectWithRetry(rabbitUrl);
  const channel = await connection.createChannel();
  await channel.assertExchange(exchange, "fanout", { durable: false });

  return channel;
}
