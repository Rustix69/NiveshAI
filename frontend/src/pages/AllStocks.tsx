import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Share2, ArrowUpDown, Filter } from "lucide-react";
import iconX from "@/assets/icon-x.png";
import iconWhatsapp from "@/assets/icon-whatsapp.png";
import iconTelegram from "@/assets/icon-telegram.png";
import iconCopy from "@/assets/icon-copy.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import RecommendationBadge from "@/components/RecommendationBadge";
import SignalBadge from "@/components/SignalBadge";
import ScoreDisplay from "@/components/ScoreDisplay";
import { allStocks } from "@/lib/mockData";
import { StockOpportunity, Recommendation } from "@/types/stock";
import { toast } from "@/hooks/use-toast";

type SortField = "score" | "name" | "price" | "change";

const AllStocksPage = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("score");
  const [filterRec, setFilterRec] = useState<"all" | Recommendation>("all");
  const [shareStock, setShareStock] = useState<StockOpportunity | null>(null);

  const filtered = useMemo(() => {
    let result = [...allStocks];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.ticker.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q)
      );
    }

    if (filterRec !== "all") {
      result = result.filter((s) => s.recommendation === filterRec);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "score": return b.score - a.score;
        case "name": return a.name.localeCompare(b.name);
        case "price": return b.price - a.price;
        case "change": return b.changePercent - a.changePercent;
        default: return 0;
      }
    });

    return result;
  }, [search, sortBy, filterRec]);

  const handleShare = (stock: StockOpportunity, method: string) => {
    const text = `📊 ${stock.name} (${stock.ticker}) — Score: ${stock.score}/100 | ${stock.recommendation} | ₹${stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${stock.change >= 0 ? "+" : ""}${stock.changePercent.toFixed(2)}%) | Signals: ${stock.signals.join(", ")} — via SignalX`;
    const url = `${window.location.origin}/stock/${stock.id}`;

    switch (method) {
      case "copy":
        navigator.clipboard.writeText(`${text}\n${url}`);
        toast({ title: "Copied to clipboard", description: "Stock details copied successfully" });
        break;
      case "whatsapp":
        window.open(`https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}`, "_blank");
        break;
      case "twitter":
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
        break;
      case "telegram":
        window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, "_blank");
        break;
    }
    setShareStock(null);
  };

  return (
      <main className="container py-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-foreground mb-0.5">All Stocks</h1>
          <p className="text-sm text-muted-foreground">
            Browse, search, and share all tracked stocks · {allStocks.length} stocks
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, ticker, or sector..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card border-border"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filterRec} onValueChange={(v) => setFilterRec(v as typeof filterRec)}>
              <SelectTrigger className="w-[130px] bg-card border-border">
                <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Buy">Buy</SelectItem>
                <SelectItem value="Watch">Watch</SelectItem>
                <SelectItem value="Short">Short</SelectItem>
                <SelectItem value="Avoid">Avoid</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortField)}>
              <SelectTrigger className="w-[130px] bg-card border-border">
                <ArrowUpDown className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="score">Score</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="change">% Change</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg font-medium">No stocks found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((stock, i) => {
              const isPositive = stock.change >= 0;
              return (
                <motion.div
                  key={stock.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Card className="border border-border bg-card shadow-soft hover:shadow-soft-md transition-all group">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <ScoreDisplay score={stock.score} recommendation={stock.recommendation} />

                        <Link to={`/stock/${stock.id}`} className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="font-semibold text-card-foreground truncate group-hover:text-primary transition-colors">
                              {stock.name}
                            </h3>
                            <RecommendationBadge recommendation={stock.recommendation} />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground font-mono">{stock.ticker}</span>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-muted-foreground">{stock.sector}</span>
                          </div>
                        </Link>

                        <div className="text-right shrink-0">
                          <p className="font-semibold text-sm text-card-foreground">
                            ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                          </p>
                          <p className={`text-xs font-medium ${isPositive ? "text-signal-buy" : "text-signal-avoid"}`}>
                            {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
                          </p>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border text-muted-foreground hover:text-primary hover:border-primary shrink-0"
                          onClick={(e) => {
                            e.preventDefault();
                            setShareStock(stock);
                          }}
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Share Dialog */}
        <Dialog open={!!shareStock} onOpenChange={() => setShareStock(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg">Share {shareStock?.name}</DialogTitle>
              <DialogDescription>Share this stock opportunity with others</DialogDescription>
            </DialogHeader>
            {shareStock && (
              <div className="space-y-3">
                <div className="bg-muted rounded-lg p-3 text-sm">
                  <p className="font-semibold text-foreground">{shareStock.name} ({shareStock.ticker})</p>
                  <p className="text-muted-foreground">
                    Score: {shareStock.score} · {shareStock.recommendation} · ₹{shareStock.price.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="border-border h-auto py-3 flex flex-col items-center gap-2" onClick={() => handleShare(shareStock, "whatsapp")}>
                    <img src={iconWhatsapp} alt="WhatsApp" className="h-8 w-8 rounded-lg" />
                    <span className="text-xs font-medium text-muted-foreground">WhatsApp</span>
                  </Button>
                  <Button variant="outline" className="border-border h-auto py-3 flex flex-col items-center gap-2" onClick={() => handleShare(shareStock, "twitter")}>
                    <img src={iconX} alt="X / Twitter" className="h-8 w-8 rounded-lg" />
                    <span className="text-xs font-medium text-muted-foreground">X / Twitter</span>
                  </Button>
                  <Button variant="outline" className="border-border h-auto py-3 flex flex-col items-center gap-2" onClick={() => handleShare(shareStock, "telegram")}>
                    <img src={iconTelegram} alt="Telegram" className="h-8 w-8 rounded-lg" />
                    <span className="text-xs font-medium text-muted-foreground">Telegram</span>
                  </Button>
                  <Button variant="outline" className="border-border h-auto py-3 flex flex-col items-center gap-2" onClick={() => handleShare(shareStock, "copy")}>
                    <img src={iconCopy} alt="Copy Link" className="h-8 w-8" />
                    <span className="text-xs font-medium text-muted-foreground">Copy Link</span>
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
  );
};

export default AllStocksPage;
