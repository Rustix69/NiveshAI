import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { StockOpportunity } from "@/types/stock";
import ScoreDisplay from "./ScoreDisplay";
import RecommendationBadge from "./RecommendationBadge";
import SignalBadge from "./SignalBadge";

interface StockCardProps {
  stock: StockOpportunity;
  index: number;
}

const StockCard = ({ stock, index }: StockCardProps) => {
  const isPositive = stock.change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/stock/${stock.id}`}>
        <Card className="border border-border bg-card shadow-soft hover:shadow-soft-lg transition-all duration-200 cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <ScoreDisplay score={stock.score} recommendation={stock.recommendation} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-base text-card-foreground truncate group-hover:text-primary transition-colors">
                    {stock.name}
                  </h3>
                  <span className="text-xs text-muted-foreground font-mono">
                    {stock.ticker}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <RecommendationBadge recommendation={stock.recommendation} />
                  <span className="text-xs text-muted-foreground">
                    {stock.sector}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {stock.signals.slice(0, 3).map((signal) => (
                    <SignalBadge key={signal} signal={signal} />
                  ))}
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="font-semibold text-card-foreground">
                  ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-sm font-medium ${isPositive ? "text-signal-buy" : "text-signal-avoid"}`}>
                  {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default StockCard;
