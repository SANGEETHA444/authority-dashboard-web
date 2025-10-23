import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { CreateCampaignDialog } from "@/components/donations/CreateCampaignDialog";
import { CampaignsTable } from "@/components/donations/CampaignsTable";
import { CampaignDetailDialog } from "@/components/donations/CampaignDetailDialog";

export interface Campaign {
  id: string;
  title: string;
  description: string;
  targetAmount?: number;
  location: string;
  image?: string;
  status: "Active" | "Closed";
  totalDonations: number;
  donorCount: number;
  createdAt: string;
  donors: Array<{
    name: string;
    amount: number;
    date: string;
  }>;
}

const Donations = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: "C001",
      title: "Cyclone Relief for Chennai",
      description: "Emergency relief fund for families affected by the recent cyclone in Chennai coastal areas.",
      targetAmount: 5000000,
      location: "Chennai, Tamil Nadu",
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=400",
      status: "Active",
      totalDonations: 3250000,
      donorCount: 245,
      createdAt: "2025-01-15",
      donors: [
        { name: "Rajesh Kumar", amount: 50000, date: "2025-01-20" },
        { name: "Priya Sharma", amount: 25000, date: "2025-01-19" },
        { name: "Anonymous", amount: 100000, date: "2025-01-18" },
      ],
    },
    {
      id: "C002",
      title: "Oil Spill Cleanup - Ennore",
      description: "Support cleanup operations and wildlife rescue efforts after major oil spill in Ennore.",
      targetAmount: 2000000,
      location: "Ennore, Tamil Nadu",
      image: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=400",
      status: "Active",
      totalDonations: 1850000,
      donorCount: 178,
      createdAt: "2025-01-10",
      donors: [
        { name: "Marine Conservation Trust", amount: 500000, date: "2025-01-19" },
        { name: "Suresh Menon", amount: 15000, date: "2025-01-17" },
      ],
    },
    {
      id: "C003",
      title: "Flood Relief - Nagapattinam",
      description: "Provide food, shelter and medical aid to flood-affected families in Nagapattinam district.",
      targetAmount: 3000000,
      location: "Nagapattinam, Tamil Nadu",
      status: "Closed",
      totalDonations: 3200000,
      donorCount: 412,
      createdAt: "2024-12-01",
      donors: [
        { name: "Lakshmi Industries", amount: 200000, date: "2024-12-15" },
        { name: "Vijay Anand", amount: 10000, date: "2024-12-14" },
      ],
    },
  ]);

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  const handleCreateCampaign = (newCampaign: Omit<Campaign, "id" | "totalDonations" | "donorCount" | "donors">) => {
    const campaign: Campaign = {
      ...newCampaign,
      id: `C${String(campaigns.length + 1).padStart(3, "0")}`,
      totalDonations: 0,
      donorCount: 0,
      donors: [],
    };
    setCampaigns([campaign, ...campaigns]);
    setIsCreateDialogOpen(false);
  };

  const handleCloseCampaign = (campaignId: string) => {
    setCampaigns(
      campaigns.map((c) =>
        c.id === campaignId ? { ...c, status: "Closed" as const } : c
      )
    );
    setSelectedCampaign(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Donation Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage relief campaigns and track donations
            </p>
          </div>
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="gap-2 bg-gradient-ocean hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            Create New Campaign
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-primary/20 hover:shadow-ocean transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Campaigns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {campaigns.filter((c) => c.status === "Active").length}
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-ocean transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Donations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                ₹{campaigns.reduce((sum, c) => sum + c.totalDonations, 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="border-success/20 hover:shadow-ocean transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Donors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">
                {campaigns.reduce((sum, c) => sum + c.donorCount, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns Table */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>All Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <CampaignsTable
              campaigns={campaigns}
              onViewDetails={setSelectedCampaign}
            />
          </CardContent>
        </Card>

        {/* Create Campaign Dialog */}
        <CreateCampaignDialog
          open={isCreateDialogOpen}
          onOpenChange={setIsCreateDialogOpen}
          onSubmit={handleCreateCampaign}
        />

        {/* Campaign Detail Dialog */}
        {selectedCampaign && (
          <CampaignDetailDialog
            campaign={selectedCampaign}
            open={!!selectedCampaign}
            onOpenChange={(open) => !open && setSelectedCampaign(null)}
            onCloseCampaign={handleCloseCampaign}
          />
        )}
      </div>
    </div>
  );
};

export default Donations;
