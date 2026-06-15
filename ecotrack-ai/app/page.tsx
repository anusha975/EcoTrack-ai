"use client";

import { useState } from "react";

export default function Calculator() {
  const [result, setResult] = useState<any>();

  const submitForm = async (e: any) => {
    e.preventDefault();

    const formData = {
      carKm: Number(e.target.carKm.value),
      busKm: Number(e.target.busKm.value),
      trainKm: Number(e.target.trainKm.value),
      electricity: Number(e.target.electricity.value),
      meatMeals: Number(e.target.meatMeals.value),
      vegMeals: Number(e.target.vegMeals.value),
      orders: Number(e.target.orders.value),
    };

    const res = await fetch("/api/carbon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Carbon Footprint Calculator
      </h1>

      <form onSubmit={submitForm} className="space-y-4">
        <input
          name="carKm"
          placeholder="Car KM"
          className="border p-2 w-full"
        />

        <input
          name="busKm"
          placeholder="Bus KM"
          className="border p-2 w-full"
        />

        <input
          name="trainKm"
          placeholder="Train KM"
          className="border p-2 w-full"
        />

        <input
          name="electricity"
          placeholder="Electricity Units"
          className="border p-2 w-full"
        />

        <input
          name="meatMeals"
          placeholder="Meat Meals"
          className="border p-2 w-full"
        />

        <input
          name="vegMeals"
          placeholder="Veg Meals"
          className="border p-2 w-full"
        />

        <input
          name="orders"
          placeholder="Online Orders"
          className="border p-2 w-full"
        />

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Calculate
        </button>
      </form>

      {result && (
        <div className="mt-8">
          <h2 className="text-xl font-bold">
            Total CO₂: {result.total.toFixed(2)} kg
          </h2>
        </div>
      )}
    </div>
  );
}