"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import EmissionChart from "@/components/EmissionChart";

export default function Dashboard() {
  const [data, setData] =
    useState<any[]>([]);

  useEffect(() => {
    fetch("/api/carbon")
      .then((res) => res.json())
      .then(setData);
  }, []);

  const latest = data[0];

  const chartData = latest
    ? [
        {
          name: "Transport",
          value: latest.transport,
        },
        {
          name: "Energy",
          value: latest.energy,
        },
        {
          name: "Food",
          value: latest.food,
        },
        {
          name: "Shopping",
          value: latest.shopping,
        },
      ]
    : [];

  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        {latest && (
          <>
            <p>
              Total: {latest.total}
              kg CO₂
            </p>

            <EmissionChart
              data={chartData}
            />
          </>
        )}
      </div>
    </>
  );
}