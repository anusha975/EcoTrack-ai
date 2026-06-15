"use client";

import { useState } from "react";

export default function CarbonForm() {
  const [result, setResult] =
    useState<any>(null);

  const [advice, setAdvice] =
    useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const form = e.currentTarget;

    const payload = {
      carKm: Number(
        (form.elements.namedItem(
          "carKm"
        ) as HTMLInputElement).value
      ),
      busKm: Number(
        (form.elements.namedItem(
          "busKm"
        ) as HTMLInputElement).value
      ),
      trainKm: Number(
        (form.elements.namedItem(
          "trainKm"
        ) as HTMLInputElement).value
      ),
      electricity: Number(
        (form.elements.namedItem(
          "electricity"
        ) as HTMLInputElement).value
      ),
      meatMeals: Number(
        (form.elements.namedItem(
          "meatMeals"
        ) as HTMLInputElement).value
      ),
      vegMeals: Number(
        (form.elements.namedItem(
          "vegMeals"
        ) as HTMLInputElement).value
      ),
      orders: Number(
        (form.elements.namedItem(
          "orders"
        ) as HTMLInputElement).value
      ),
    };

    const res = await fetch(
      "/api/carbon",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();

    setResult(data);

    const aiRes = await fetch(
      "/api/ai",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          total: data.total,
        }),
      }
    );

    const aiData =
      await aiRes.json();

    setAdvice(aiData.advice);
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <input name="carKm" placeholder="Car KM" className="border p-2 w-full"/>
        <input name="busKm" placeholder="Bus KM" className="border p-2 w-full"/>
        <input name="trainKm" placeholder="Train KM" className="border p-2 w-full"/>
        <input name="electricity" placeholder="Electricity Units" className="border p-2 w-full"/>
        <input name="meatMeals" placeholder="Meat Meals" className="border p-2 w-full"/>
        <input name="vegMeals" placeholder="Veg Meals" className="border p-2 w-full"/>
        <input name="orders" placeholder="Online Orders" className="border p-2 w-full"/>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Calculate
        </button>
      </form>

      {result && (
        <div className="mt-6">
          <h2>Total CO₂: {result.total.toFixed(2)} kg</h2>
          <h2>Eco Score: {result.ecoScore}</h2>

          <pre className="whitespace-pre-wrap mt-4">
            {advice}
          </pre>
        </div>
      )}
    </div>
  );
}