export type Recommendation = "Buy" | "Watch" | "Short" | "Avoid";

export type SignalType = 
  | "Volume Spike" 
  | "Breakout" 
  | "News Sentiment" 
  | "Momentum" 
  | "Support Level"
  | "RSI Oversold"
  | "Insider Activity";

export interface ScoreBreakdown {
  signal: SignalType;
  points: number;
}

export interface StockOpportunity {
  id: string;
  name: string;
  ticker: string;
  score: number;
  recommendation: Recommendation;
  signals: SignalType[];
  price: number;
  change: number;
  changePercent: number;
  explanation: string;
  scoreBreakdown: ScoreBreakdown[];
  sector: string;
}

export interface Alert {
  id: string;
  stockId: string;
  stockName: string;
  ticker: string;
  message: string;
  timestamp: string;
  status: "New" | "Viewed";
  recommendation: Recommendation;
}
