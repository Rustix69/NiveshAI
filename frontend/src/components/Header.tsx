import { Link, useLocation } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { mockAlerts } from "@/lib/mockData";
import iconDashboard from "@/assets/icon-dashboard.png";
import iconAllStocks from "@/assets/icon-allstocks.png";
import iconAlerts from "@/assets/icon-alerts.png";

const navItems = [
  { label: "Dashboard", path: "/", icon: iconDashboard },
  { label: "All Stocks", path: "/stocks", icon: iconAllStocks },
  { label: "Alerts", path: "/alerts", icon: iconAlerts },
];

const Header = () => {
  const location = useLocation();
  const newAlertCount = mockAlerts.filter((a) => a.status === "New").length;

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center">
          <div className="bg-primary rounded-lg px-4 py-1.5">
            <span className="font-semibold text-lg tracking-tight text-primary-foreground">
              Nivesh AI
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
<img src={item.icon} alt={item.label} className={`h-4 w-4 ${isActive ? "invert" : ""}`} />
                {item.label}
                {item.label === "Alerts" && newAlertCount > 0 && (
                  <Badge className="bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0 min-w-[18px] h-[18px] flex items-center justify-center rounded-full absolute -top-1.5 -right-1.5">
                    {newAlertCount}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
