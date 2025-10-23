import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, User, Download, CheckCircle2, Clock } from "lucide-react";
import { Report } from "@/pages/Reports";
import { toast } from "sonner";

interface ReportDetailDialogProps {
  report: Report | null;
  open: boolean;
  onClose: () => void;
  onStatusUpdate: (reportId: string, newStatus: "In Review" | "Resolved") => void;
}

export const ReportDetailDialog = ({ report, open, onClose, onStatusUpdate }: ReportDetailDialogProps) => {
  if (!report) return null;

  const handleStatusUpdate = (newStatus: "In Review" | "Resolved") => {
    onStatusUpdate(report.id, newStatus);
    toast.success(`Report ${report.id} marked as ${newStatus}`);
    onClose();
  };

  const handleDownloadReport = () => {
    toast.success("Report download started");
    // In a real app, this would generate and download a PDF
    console.log("Downloading report:", report.id);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            <span>Report Details - {report.id}</span>
            <Badge variant={report.status === "New" ? "default" : report.status === "In Review" ? "secondary" : "outline"}>
              {report.status}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hazard Information */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Hazard Information</h3>
            <div className="bg-accent/30 rounded-lg p-4 space-y-3">
              <div>
                <span className="text-sm font-medium text-muted-foreground">Hazard Type:</span>
                <p className="text-foreground font-semibold text-lg">{report.hazardType}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-muted-foreground">Description:</span>
                <p className="text-foreground mt-1">{report.description}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Report Metadata */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Report Metadata</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Location</p>
                  <p className="text-foreground">{report.location}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Lat: {report.latitude}, Lng: {report.longitude}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Date & Time</p>
                  <p className="text-foreground">{report.dateTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Submitted By</p>
                  <p className="text-foreground">{report.submittedBy}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Media Evidence */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Evidence & Media</h3>
            
            {/* Images */}
            {report.images && report.images.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Images ({report.images.length})</p>
                <div className="grid grid-cols-2 gap-3">
                  {report.images.map((image, index) => (
                    <div key={index} className="relative aspect-video rounded-lg overflow-hidden border-2 border-border">
                      <img
                        src={image}
                        alt={`Evidence ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video */}
            {report.videoUrl && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Video Evidence</p>
                <div className="bg-accent/30 rounded-lg p-4 flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded">
                    <svg className="h-6 w-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-medium">Video File Available</p>
                    <p className="text-xs text-muted-foreground">{report.videoUrl}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Play Video
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
          <div className="flex-1 flex gap-2">
            <Button variant="outline" onClick={handleDownloadReport} className="flex-1 sm:flex-initial">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
          <div className="flex gap-2">
            {report.status !== "In Review" && report.status !== "Resolved" && (
              <Button variant="secondary" onClick={() => handleStatusUpdate("In Review")}>
                <Clock className="h-4 w-4 mr-2" />
                Mark In Review
              </Button>
            )}
            {report.status !== "Resolved" && (
              <Button variant="default" onClick={() => handleStatusUpdate("Resolved")}>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Mark Resolved
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
