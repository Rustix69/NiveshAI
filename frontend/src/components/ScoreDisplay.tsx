import { Recommendation } from "@/types/stock";

interface ScoreDisplayProps {
  score: number;
  recommendation: Recommendation;
  size?: "sm" | "lg";
}

const ScoreDisplay = ({ score, recommendation, size = "sm" }: ScoreDisplayProps) => {
  const bgMap: Record<Recommendation, string> = {
    Buy: "bg-signal-buy/10 text-signal-buy",
    Watch: "bg-signal-watch/10 text-signal-watch",
    Short: "bg-signal-short/10 text-signal-short",
    Avoid: "bg-signal-avoid/10 text-signal-avoid",
  };

  const sizeClasses = size === "lg"
    ? "w-20 h-20 text-3xl"
    : "w-12 h-12 text-lg";

  return (
    <div
      className={`${sizeClasses} ${bgMap[recommendation]} rounded-lg font-mono font-bold flex items-center justify-center`}
    >
      {score}
    </div>
  );
};

export default ScoreDisplay;
