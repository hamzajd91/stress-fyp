const amqp = require("amqplib");

const latestByUser = {};

async function startRabbitConsumer() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const queue = "stress_alerts";

    await channel.assertQueue(queue, { durable: true });

    console.log("🐇 Connected to RabbitMQ, listening...");

    channel.consume(queue, (msg) => {
      if (!msg) return;

      try {
        const content = msg.content.toString();
        const parsed = JSON.parse(content);

        console.log("📥 RabbitMQ Data:", parsed);

        if (parsed.user_id) {
          latestByUser[parsed.user_id] = parsed;
        }

        channel.ack(msg);
      } catch (err) {
        console.error("RabbitMQ message parse error:", err.message);
        channel.ack(msg);
      }
    });
  } catch (err) {
    console.error("RabbitMQ error:", err.message);
  }
}

function getLatestData(userId) {
  if (!userId) return null;
  return latestByUser[userId] || null;
}

module.exports = {
  startRabbitConsumer,
  getLatestData,
};