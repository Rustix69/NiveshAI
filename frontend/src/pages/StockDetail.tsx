import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import ScoreDisplay from "@/components/ScoreDisplay";
import RecommendationBadge from "@/components/RecommendationBadge";
import SignalBadge from "@/components/SignalBadge";
import { allStocks } from "@/lib/mockData";

const StockDetail = () => {
  const { id } = useParams<{ id: string }>();
  const stock = allStocks.find((s) => s.id === id);

  if (!stock) {
    return (
      <main className="container py-8">
          <p className="text-muted-foreground">Stock not found.</p>
          <Link to="/">
            <Button variant="outline" className="mt-4 border-border">Back to Dashboard</Button>
          </Link>
      </main>
    );
  }

  const isPositive = stock.change >= 0;
  const totalPoints = stock.scoreBreakdown.reduce((sum, b) => sum + b.points, 0);

  return (
      <main className="container py-6 max-w-3xl">
        <Link to="/">
          <Button variant="outline" className="mb-5 border-border text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Back
          </Button>
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border border-border bg-card shadow-soft mb-4">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h1 className="text-xl font-bold text-card-foreground">{stock.name}</h1>
                    <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded">
                      {stock.ticker}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <RecommendationBadge recommendation={stock.recommendation} />
                    <span className="text-xs text-muted-foreground">{stock.sector}</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold text-card-foreground">
                      ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                    <span className={`text-base font-medium ${isPositive ? "text-signal-buy" : "text-signal-avoid"}`}>
                      {isPositive ? "+" : ""}{stock.change.toFixed(2)} ({isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
                <ScoreDisplay score={stock.score} recommendation={stock.recommendation} size="lg" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card className="border border-border bg-card shadow-soft mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Detected Signals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {stock.signals.map((signal) => (
                  <SignalBadge key={signal} signal={signal} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card className="border border-border bg-card shadow-soft mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                AI Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-card-foreground leading-relaxed">{stock.explanation}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
          <Card className="border border-border bg-card shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Score Audit Trail</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible defaultValue="breakdown">
                <AccordionItem value="breakdown" className="border-b border-border">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline">
                    How was the score calculated?
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 pt-1">
                      {stock.scoreBreakdown.map((item) => (
                        <div key={item.signal} className="flex items-center justify-between bg-muted rounded-md p-2.5">
                          <span className="text-sm text-foreground">{item.signal}</span>
                          <span className="text-sm font-semibold text-signal-buy">+{item.points}</span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between bg-primary text-primary-foreground rounded-md p-2.5">
                        <span className="text-sm font-semibold">Total Score</span>
                        <span className="text-lg font-bold">{totalPoints}</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>
      </main>
  );
};

export default StockDetail;
