import { StatCard } from "../stat-card";
import { DollarSign } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="p-6 bg-background">
      <StatCard
        title="Total Revenue"
        value="$45,231"
        icon={DollarSign}
        trend="20.1% from last month"
        trendUp={true}
      />
    </div>
  );
}
