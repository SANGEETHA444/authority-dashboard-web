import { StatCard } from "@/components/dashboard/StatCard";
import { QuickActionButton } from "@/components/dashboard/QuickActionButton";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { useNavigate } from "react-router-dom";
import { 
  AlertTriangle, 
  IndianRupee, 
  Megaphone, 
  FileText, 
  HandCoins, 
  PlusCircle,
  Waves
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b-2 border-border bg-card shadow-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-ocean">
              <Waves className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Ocean Hazard Authority Dashboard</h1>
              <p className="text-sm text-muted-foreground">Monitor and manage coastal safety operations</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Hazards Reported Today"
            value={23}
            icon={AlertTriangle}
            variant="warning"
            trend={{ value: "12% from yesterday", isPositive: false }}
          />
          <StatCard
            title="Total Donations Received"
            value="₹12.5L"
            icon={IndianRupee}
            variant="success"
            trend={{ value: "₹85K today", isPositive: true }}
          />
          <StatCard
            title="Active Campaigns"
            value={5}
            icon={Megaphone}
            variant="accent"
            trend={{ value: "2 ending soon", isPositive: true }}
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickActionButton
              label="View Reports"
              icon={FileText}
              onClick={() => navigate("/reports")}
              variant="default"
            />
            <QuickActionButton
              label="View Donations"
              icon={HandCoins}
              onClick={() => console.log("View Donations")}
              variant="accent"
            />
            <QuickActionButton
              label="Post Campaign"
              icon={PlusCircle}
              onClick={() => console.log("Post Campaign")}
              variant="warning"
            />
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </main>
    </div>
  );
};

export default Dashboard;
