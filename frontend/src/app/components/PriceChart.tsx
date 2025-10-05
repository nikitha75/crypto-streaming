import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface PriceChartProps {
  data: { time: string; price: number }[];
}

export const PriceChart: React.FC<PriceChartProps> = ({ data }) => (
  <LineChart width={600} height={300} data={data}>
    <CartesianGrid stroke="#ccc" />
    <XAxis dataKey="time" />
    <YAxis />
    <Tooltip />
    <Line type="monotone" dataKey="price" stroke="#8884d8" />
  </LineChart>
);
