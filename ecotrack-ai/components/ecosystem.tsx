type Props = {
  score: number;
};

export default function EcoScore({
  score,
}: Props) {
  return (
    <div className="bg-green-100 p-4 rounded-lg">
      <h2 className="text-xl font-bold">
        Eco Score
      </h2>

      <p className="text-4xl">
        {score}/100
      </p>
    </div>
  );
}