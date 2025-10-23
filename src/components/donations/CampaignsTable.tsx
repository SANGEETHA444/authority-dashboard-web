import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Campaign } from "@/pages/Donations";

interface CampaignsTableProps {
  campaigns: Campaign[];
  onViewDetails: (campaign: Campaign) => void;
}

export const CampaignsTable = ({ campaigns, onViewDetails }: CampaignsTableProps) => {
  const getProgressPercentage = (campaign: Campaign) => {
    if (!campaign.targetAmount) return 0;
    return Math.round((campaign.totalDonations / campaign.targetAmount) * 100);
  };

  return (
    <div className="rounded-md border border-primary/20">
      <Table>
        <TableHeader>
          <TableRow className="bg-primary/5 hover:bg-primary/10">
            <TableHead className="font-semibold">Campaign ID</TableHead>
            <TableHead className="font-semibold">Title</TableHead>
            <TableHead className="font-semibold">Location</TableHead>
            <TableHead className="font-semibold">Target</TableHead>
            <TableHead className="font-semibold">Raised</TableHead>
            <TableHead className="font-semibold">Progress</TableHead>
            <TableHead className="font-semibold">Donors</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((campaign) => (
            <TableRow key={campaign.id} className="hover:bg-primary/5">
              <TableCell className="font-medium">{campaign.id}</TableCell>
              <TableCell className="max-w-xs">
                <div className="truncate font-medium">{campaign.title}</div>
                <div className="text-xs text-muted-foreground truncate">
                  {campaign.description}
                </div>
              </TableCell>
              <TableCell>{campaign.location}</TableCell>
              <TableCell>
                {campaign.targetAmount
                  ? `₹${campaign.targetAmount.toLocaleString()}`
                  : "N/A"}
              </TableCell>
              <TableCell className="font-semibold text-accent">
                ₹{campaign.totalDonations.toLocaleString()}
              </TableCell>
              <TableCell>
                {campaign.targetAmount && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-secondary rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-ocean transition-all"
                        style={{ width: `${getProgressPercentage(campaign)}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium">
                      {getProgressPercentage(campaign)}%
                    </span>
                  </div>
                )}
              </TableCell>
              <TableCell>
                <div className="font-semibold">{campaign.donorCount}</div>
              </TableCell>
              <TableCell>
                <Badge
                  variant={campaign.status === "Active" ? "default" : "secondary"}
                  className={
                    campaign.status === "Active"
                      ? "bg-success text-white"
                      : "bg-secondary"
                  }
                >
                  {campaign.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewDetails(campaign)}
                  className="gap-2 hover:bg-primary/10"
                >
                  <Eye className="h-4 w-4" />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
