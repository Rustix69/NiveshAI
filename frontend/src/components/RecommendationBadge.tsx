import { Recommendation } from "@/types/stock";
import { Badge } from "@/components/ui/badge";

interface RecommendationBadgeProps {
  recommendation: Recommendation;
}

const RecommendationBadge = ({ recommendation }: RecommendationBadgeProps) => {
  const styles: Record<Recommendation, string> = {
    Buy: "bg-signal-buy/15 text-signal-buy border-signal-buy/30 hover:bg-signal-buy/15 hover:text-signal-buy",
    Watch: "bg-signal-watch/15 text-signal-watch border-signal-watch/30 hover:bg-signal-watch/15 hover:text-signal-watch",
    Short: "bg-signal-short/15 text-signal-short border-signal-short/30 hover:bg-signal-short/15 hover:text-signal-short",
    Avoid: "bg-signal-avoid/15 text-signal-avoid border-signal-avoid/30 hover:bg-signal-avoid/15 hover:text-signal-avoid",
  };

  return (
    <Badge variant="outline" className={`${styles[recommendation]} font-medium text-xs px-2 py-0.5 rounded-md`}>
      {recommendation}
    </Badge>
  );
};

export default RecommendationBadge;
