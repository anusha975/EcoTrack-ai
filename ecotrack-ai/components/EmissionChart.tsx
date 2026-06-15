"use client";

import {
  PieChart,
  Pie,
  Tooltip,
} from "recharts";

export default function EmissionChart({
  data,
}: any) {
  return (
    <PieChart width={400} height={300}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
      />
      <Tooltip />
    </PieChart>
  );
}