import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import { Report } from "@/pages/Reports";

interface ReportsTableProps {
  reports: Report[];
  onViewDetails: (report: Report) => void;
}

const getStatusVariant = (status: Report["status"]) => {
  switch (status) {
    case "New":
      return "default";
    case "In Review":
      return "secondary";
    case "Resolved":
      return "outline";
    default:
      return "default";
  }
};

export const ReportsTable = ({ reports, onViewDetails }: ReportsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Report ID</TableHead>
          <TableHead>Hazard Type</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Date & Time</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
              No reports found
            </TableCell>
          </TableRow>
        ) : (
          reports.map((report) => (
            <TableRow key={report.id} className="cursor-pointer hover:bg-accent/50">
              <TableCell className="font-medium">{report.id}</TableCell>
              <TableCell>{report.hazardType}</TableCell>
              <TableCell>{report.location}</TableCell>
              <TableCell className="text-sm">{report.dateTime}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm" onClick={() => onViewDetails(report)}>
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
