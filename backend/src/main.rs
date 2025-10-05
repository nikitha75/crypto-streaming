use futures::StreamExt;
use rdkafka::consumer::{Consumer, StreamConsumer};
use rdkafka::producer::{FutureProducer, FutureRecord};
use rdkafka::ClientConfig;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::HashMap;
use std::time::Duration;

#[derive(Debug, Deserialize)]
struct Trade {
    token_address: String,
    price_in_sol: String,
}

#[derive(Debug, Serialize)]
struct RsiData {
    token_address: String,
    rsi: f64,
}

#[tokio::main]
async fn main() {
    let consumer: StreamConsumer = ClientConfig::new()
        .set("group.id", "rsi-consumer-group")
        .set("bootstrap.servers", "127.0.0.1:9092")
        .create()
        .expect("Consumer creation failed");

    consumer
        .subscribe(&["trade-data"])
        .expect("Can't subscribe to topic");

    let producer: FutureProducer = ClientConfig::new()
        .set("bootstrap.servers", "127.0.0.1:9092")
        .create()
        .expect("Producer creation failed");

    let mut price_history: HashMap<String, Vec<f64>> = HashMap::new();

    println!("🚀 RSI service started, consuming trade-data...");

    let mut message_stream = consumer.stream();

    while let Some(message) = message_stream.next().await {
        match message {
            Ok(m) => {
                if let Some(payload) = m.payload_view::<str>().unwrap_or(None) {
                    if let Ok(trade_json) = serde_json::from_str::<Value>(payload) {
                        let token = trade_json["token_address"].as_str().unwrap_or("").to_string();
                        let price_str = trade_json["price_in_sol"].as_str().unwrap_or("0");
                        let price: f64 = price_str.parse().unwrap_or(0.0);

                        price_history.entry(token.clone()).or_default().push(price);

                        let prices = price_history.get(&token).unwrap();
                        if prices.len() >= 15 {
                            let rsi = calculate_rsi(prices);
                            let rsi_data = RsiData { token_address: token.clone(), rsi };

                            let json = serde_json::to_string(&rsi_data).unwrap();
                            let record = FutureRecord::to("rsi-data").payload(&json).key(&token);

                            producer.send(record, Duration::from_secs(0)).await.unwrap();
                            println!("📤 Published RSI for {}: {}", token, rsi);
                        }
                    }
                }
            }
            Err(e) => eprintln!("❌ Error consuming message: {}", e),
        }
    }
}

fn calculate_rsi(prices: &Vec<f64>) -> f64 {
    let period = 14;
    if prices.len() <= period {
        return 50.0;
    }

    let mut gains = 0.0;
    let mut losses = 0.0;

    for i in (prices.len() - period)..prices.len() {
        let diff = prices[i] - prices[i - 1];
        if diff > 0.0 {
            gains += diff;
        } else {
            losses -= diff;
        }
    }

    let avg_gain = gains / period as f64;
    let avg_loss = losses / period as f64;

    if avg_loss == 0.0 {
        return 100.0;
    }

    let rs = avg_gain / avg_loss;
    100.0 - (100.0 / (1.0 + rs))
}
