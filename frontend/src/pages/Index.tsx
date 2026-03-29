import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import StockCard from "@/components/StockCard";
import { mockStocks } from "@/lib/mockData";
import { Recommendation } from "@/types/stock";
import { TrendingUp, Eye, AlertTriangle, TrendingDown } from "lucide-react";

const Dashboard = () => {
  const [loading] = useState(false);

  const filterByRec = (rec: Recommendation) =>
    mockStocks.filter((s) => s.recommendation === rec);

  const sorted = [...mockStocks].sort((a, b) => b.score - a.score);

  return (
      <main className="container py-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-foreground mb-0.5">
            Top Opportunities Today
          </h1>
          <p className="text-sm text-muted-foreground">
            AI-detected signals across NSE/BSE · {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Buy", count: filterByRec("Buy").length, icon: TrendingUp, color: "bg-signal-buy/10 text-signal-buy" },
            { label: "Watch", count: filterByRec("Watch").length, icon: Eye, color: "bg-signal-watch/10 text-signal-watch" },
            { label: "Short", count: filterByRec("Short").length, icon: TrendingDown, color: "bg-signal-short/10 text-signal-short" },
            { label: "Avoid", count: filterByRec("Avoid").length, icon: AlertTriangle, color: "bg-signal-avoid/10 text-signal-avoid" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-border bg-card rounded-lg p-3 shadow-soft flex items-center gap-3"
            >
              <div className={`${stat.color} p-2 rounded-lg`}>
                <stat.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xl font-bold text-card-foreground">{stat.count}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-muted border border-border rounded-lg p-0.5 h-auto mb-5">
            {["all", "buy", "watch", "short", "avoid"].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="text-sm font-medium capitalize px-4 py-1.5 data-[state=active]:bg-background data-[state=active]:shadow-soft rounded-md"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {loading ? (
            <div className="grid gap-3 md:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="border border-border rounded-lg p-4 bg-card">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-5 w-36 rounded" />
                      <Skeleton className="h-4 w-20 rounded" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20 rounded" />
                      <Skeleton className="h-4 w-14 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <TabsContent value="all" className="mt-0">
                <div className="grid gap-3 md:grid-cols-2">
                  {sorted.map((stock, i) => (
                    <StockCard key={stock.id} stock={stock} index={i} />
                  ))}
                </div>
              </TabsContent>
              {(["Buy", "Watch", "Short", "Avoid"] as Recommendation[]).map((rec) => (
                <TabsContent key={rec} value={rec.toLowerCase()} className="mt-0">
                  <div className="grid gap-3 md:grid-cols-2">
                    {filterByRec(rec).map((stock, i) => (
                      <StockCard key={stock.id} stock={stock} index={i} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </>
          )}
        </Tabs>
      </main>
  );
};

export default Dashboard;
