import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MapPin, Calendar, Target, Users, XCircle } from "lucide-react";
import { Campaign } from "@/pages/Donations";

interface CampaignDetailDialogProps {
  campaign: Campaign;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseCampaign: (campaignId: string) => void;
}

export const CampaignDetailDialog = ({
  campaign,
  open,
  onOpenChange,
  onCloseCampaign,
}: CampaignDetailDialogProps) => {
  const progressPercentage = campaign.targetAmount
    ? Math.round((campaign.totalDonations / campaign.targetAmount) * 100)
    : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {campaign.title}
              </DialogTitle>
              <DialogDescription className="mt-2">
                Campaign ID: {campaign.id}
              </DialogDescription>
            </div>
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
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Campaign Image */}
          {campaign.image && (
            <div className="rounded-lg overflow-hidden border border-primary/20">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-64 object-cover"
              />
            </div>
          )}

          {/* Campaign Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{campaign.location}</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Created Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">
                  {new Date(campaign.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{campaign.description}</p>
            </CardContent>
          </Card>

          {/* Donation Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="h-4 w-4 text-accent" />
                  Target Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-accent">
                  {campaign.targetAmount
                    ? `₹${campaign.targetAmount.toLocaleString()}`
                    : "N/A"}
                </p>
              </CardContent>
            </Card>

            <Card className="border-success/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="h-4 w-4 text-success" />
                  Total Raised
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-success">
                  ₹{campaign.totalDonations.toLocaleString()}
                </p>
                {campaign.targetAmount && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {progressPercentage}% of target
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  Total Donors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">{campaign.donorCount}</p>
              </CardContent>
            </Card>
          </div>

          {/* Progress Bar */}
          {campaign.targetAmount && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Campaign Progress</span>
                    <span className="font-semibold">{progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-ocean transition-all"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Donor List */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Recent Donors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-primary/20">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-primary/5">
                      <TableHead className="font-semibold">Donor Name</TableHead>
                      <TableHead className="font-semibold">Amount</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaign.donors.map((donor, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{donor.name}</TableCell>
                        <TableCell className="font-semibold text-success">
                          ₹{donor.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {new Date(donor.date).toLocaleDateString("en-IN")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {campaign.status === "Active" && (
            <Button
              variant="destructive"
              onClick={() => {
                onCloseCampaign(campaign.id);
              }}
              className="gap-2"
            >
              <XCircle className="h-4 w-4" />
              Close Campaign
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
