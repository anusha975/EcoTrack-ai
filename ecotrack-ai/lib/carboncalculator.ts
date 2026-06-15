export function calculateCarbon(data: any) {
  const transport =
    data.carKm * 0.21 +
    data.busKm * 0.08 +
    data.trainKm * 0.04;

  const energy =
    data.electricity * 0.82;

  const food =
    data.meatMeals * 5 +
    data.vegMeals * 1;

  const shopping =
    data.orders * 2;

  const total =
    transport +
    energy +
    food +
    shopping;

  const ecoScore = Math.max(
    0,
    100 - Math.round(total / 10)
  );

  return {
    transport,
    energy,
    food,
    shopping,
    total,
    ecoScore,
  };
}