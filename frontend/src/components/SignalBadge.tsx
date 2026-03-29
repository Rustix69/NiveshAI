import { SignalType } from "@/types/stock";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  BarChart3,
  Newspaper,
  Zap,
  Shield,
  Activity,
  UserCheck,
} from "lucide-react";

const signalIcons: Record<SignalType, React.ReactNode> = {
  "Volume Spike": <BarChart3 className="h-3 w-3" />,
  Breakout: <TrendingUp className="h-3 w-3" />,
  "News Sentiment": <Newspaper className="h-3 w-3" />,
  Momentum: <Zap className="h-3 w-3" />,
  "Support Level": <Shield className="h-3 w-3" />,
  "RSI Oversold": <Activity className="h-3 w-3" />,
  "Insider Activity": <UserCheck className="h-3 w-3" />,
};

interface SignalBadgeProps {
  signal: SignalType;
}

const SignalBadge = ({ signal }: SignalBadgeProps) => {
  return (
    <Badge
      variant="outline"
      className="bg-muted/60 text-muted-foreground border-border font-normal text-xs gap-1 px-2 py-0.5 rounded-md"
    >
      {signalIcons[signal]}
      {signal}
    </Badge>
  );
};

export default SignalBadge;
