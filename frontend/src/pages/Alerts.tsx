import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import RecommendationBadge from "@/components/RecommendationBadge";
import { mockAlerts } from "@/lib/mockData";
import { Alert } from "@/types/stock";
import { Clock, ArrowRight } from "lucide-react";

const AlertsPage = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const markViewed = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Viewed" as const } : a))
    );
  };

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
      <main className="container py-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-foreground mb-0.5">
            Signal Alerts
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time AI-detected opportunities
          </p>
        </motion.div>

        <div className="space-y-2">
          {alerts.map((alert, i) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/stock/${alert.stockId}`}
                onClick={() => markViewed(alert.id)}
              >
                <Card
                  className={`border border-border bg-card shadow-soft hover:shadow-soft-md transition-all cursor-pointer ${
                    alert.status === "New" ? "border-l-[3px] border-l-primary" : ""
                  }`}
                >
                  <CardContent className="p-3.5 flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className="font-semibold text-sm text-card-foreground">
                          {alert.stockName}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          {alert.ticker}
                        </span>
                        <RecommendationBadge recommendation={alert.recommendation} />
                        {alert.status === "New" && (
                          <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0 rounded">
                            NEW
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span className="text-xs font-mono">{formatTime(alert.timestamp)}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
  );
};

export default AlertsPage;
