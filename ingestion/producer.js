import fs from "fs";
import csv from "csv-parser";
import { Kafka } from "kafkajs";

// Connect to Redpanda
// const kafka = new Kafka({
//   clientId: "crypto-ingestion",
//   brokers: ["localhost:9092"],
// });
const kafka = new Kafka({
  clientId: "crypto-ingestion",
  brokers: ["127.0.0.1:9092"],
});

const producer = kafka.producer();

async function produceMessages() {
  await producer.connect();
  console.log("🚀 Connected to Redpanda, starting ingestion...");

  fs.createReadStream("trades_data.csv")
    .pipe(csv())
    .on("data", async (row) => {
      try {
        await producer.send({
          topic: "trade-data",
          messages: [{ value: JSON.stringify(row) }],
        });
        console.log(`📤 Sent: ${JSON.stringify(row)}`);
      } catch (err) {
        console.error("❌ Error sending message:", err);
      }
    })
    .on("end", async () => {
      console.log("✅ Finished streaming CSV data!");
      await producer.disconnect();
    });
}

produceMessages().catch(console.error);
