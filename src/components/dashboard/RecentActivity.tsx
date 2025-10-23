import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, MapPin, Clock } from "lucide-react";

interface Activity {
  id: string;
  type: "hazard" | "donation" | "campaign";
  title: string;
  location?: string;
  time: string;
  severity?: "high" | "medium" | "low";
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "hazard",
    title: "Oil Spill Reported",
    location: "Chennai Coast",
    time: "15 mins ago",
    severity: "high",
  },
  {
    id: "2",
    type: "donation",
    title: "Donation Received - ₹50,000",
    time: "32 mins ago",
  },
  {
    id: "3",
    type: "hazard",
    title: "Cyclone Warning",
    location: "Visakhapatnam",
    time: "1 hour ago",
    severity: "high",
  },
  {
    id: "4",
    type: "hazard",
    title: "Tidal Surge Alert",
    location: "Mumbai Harbor",
    time: "2 hours ago",
    severity: "medium",
  },
];

export const RecentActivity = () => {
  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium":
        return "bg-warning/10 text-warning border-warning/20";
      case "low":
        return "bg-success/10 text-success border-success/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="shadow-card border-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-sm text-foreground truncate">
                    {activity.title}
                  </p>
                  {activity.severity && (
                    <Badge variant="outline" className={getSeverityColor(activity.severity)}>
                      {activity.severity}
                    </Badge>
                  )}
                </div>
                {activity.location && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <MapPin className="h-3 w-3" />
                    <span>{activity.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
