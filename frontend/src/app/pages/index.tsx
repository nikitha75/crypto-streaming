import React, { useEffect, useState } from "react";
import axios from "axios";
import { TokenSelector } from "../components/TokenSelector";
import { PriceChart } from "../components/PriceChart";
import { RsiChart } from "../components/RsiChart";

interface PriceData {
  time: string;
  price: number;
}

interface RsiData {
  time: string;
  rsi: number;
}

export default function Home() {
  const [tokens, setTokens] = useState<string[]>([]);
  const [selectedToken, setSelectedToken] = useState("");
  const [priceData, setPriceData] = useState<PriceData[]>([]);
  const [rsiData, setRsiData] = useState<RsiData[]>([]);

  useEffect(() => {
    // Mock tokens — later replace with real backend API call
    setTokens(["token1", "token2", "token3", "token4", "token5"]);
    setSelectedToken("token1");
  }, []);

  useEffect(() => {
    if (!selectedToken) return;

    // Replace with backend API calls to get price and RSI
    setPriceData([
      { time: "T1", price: 0.1 },
      { time: "T2", price: 0.2 },
      { time: "T3", price: 0.15 },
    ]);

    setRsiData([
      { time: "T1", rsi: 40 },
      { time: "T2", rsi: 60 },
      { time: "T3", rsi: 50 },
    ]);
  }, [selectedToken]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Crypto RSI Dashboard</h1>
      <TokenSelector tokens={tokens} selectedToken={selectedToken} onChange={setSelectedToken} />
      <div className="mt-8">
        <h2 className="text-xl font-semibold">Price Chart</h2>
        <PriceChart data={priceData} />
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-semibold">RSI Chart</h2>
        <RsiChart data={rsiData} />
      </div>
    </div>
  );
}
