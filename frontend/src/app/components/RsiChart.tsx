import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";

interface RsiChartProps {
  data: { time: string; rsi: number }[];
}

export const RsiChart: React.FC<RsiChartProps> = ({ data }) => (
  <LineChart width={600} height={300} data={data}>
    <CartesianGrid stroke="#ccc" />
    <XAxis dataKey="time" />
    <YAxis domain={[0, 100]} />
    <Tooltip />
    <Line type="monotone" dataKey="rsi" stroke="#82ca9d" />
    <ReferenceLine y={70} stroke="red" strokeDasharray="3 3" />
    <ReferenceLine y={30} stroke="green" strokeDasharray="3 3" />
  </LineChart>
);
