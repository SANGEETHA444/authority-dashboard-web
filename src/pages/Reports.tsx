import { useState } from "react";
import { MapPin, Filter, Search, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ReportMap } from "@/components/reports/ReportMap";
import { ReportsTable } from "@/components/reports/ReportsTable";
import { ReportDetailDialog } from "@/components/reports/ReportDetailDialog";
import { useNavigate } from "react-router-dom";

export interface Report {
  id: string;
  hazardType: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  dateTime: string;
  status: "New" | "In Review" | "Resolved";
  submittedBy: string;
  images: string[];
  videoUrl?: string;
}

// Mock data
const mockReports: Report[] = [
  {
    id: "HR001",
    hazardType: "Oil Spill",
    description: "Large oil spill detected near fishing dock. Urgent action required.",
    location: "Marina Bay, Sector 12",
    latitude: 13.0827,
    longitude: 80.2707,
    dateTime: "2025-10-23 09:15 AM",
    status: "New",
    submittedBy: "Citizen #12345",
    images: ["https://images.unsplash.com/photo-1611273426858-450d8e3c9fce", "https://images.unsplash.com/photo-1621451537084-482c73073a0f"],
    videoUrl: "https://example.com/video1.mp4"
  },
  {
    id: "HR002",
    hazardType: "Cyclone Warning",
    description: "Severe cyclone approaching coastal area. High wind speed detected.",
    location: "Coastal Road, Zone 5",
    latitude: 12.9716,
    longitude: 80.1946,
    dateTime: "2025-10-23 08:30 AM",
    status: "In Review",
    submittedBy: "Citizen #23456",
    images: ["https://images.unsplash.com/photo-1527482797697-8795b05a13fe"],
  },
  {
    id: "HR003",
    hazardType: "Tidal Surge",
    description: "Abnormal tidal waves observed. Risk of coastal flooding.",
    location: "Beach Front, District 3",
    latitude: 13.0569,
    longitude: 80.2425,
    dateTime: "2025-10-22 06:45 PM",
    status: "Resolved",
    submittedBy: "Citizen #34567",
    images: ["https://images.unsplash.com/photo-1559827260-dc66d52bef19", "https://images.unsplash.com/photo-1505142468610-359e7d316be0"],
    videoUrl: "https://example.com/video3.mp4"
  },
  {
    id: "HR004",
    hazardType: "Marine Debris",
    description: "Massive accumulation of plastic waste threatening marine life.",
    location: "North Shore, Sector 8",
    latitude: 13.1105,
    longitude: 80.2958,
    dateTime: "2025-10-22 02:20 PM",
    status: "New",
    submittedBy: "Citizen #45678",
    images: ["https://images.unsplash.com/photo-1621451537084-482c73073a0f"],
  },
];

const Reports = () => {
  const navigate = useNavigate();
  const [reports] = useState<Report[]>(mockReports);
  const [filteredReports, setFilteredReports] = useState<Report[]>(mockReports);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [hazardTypeFilter, setHazardTypeFilter] = useState<string>("all");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterReports(query, hazardTypeFilter);
  };

  const handleHazardTypeFilter = (type: string) => {
    setHazardTypeFilter(type);
    filterReports(searchQuery, type);
  };

  const filterReports = (query: string, type: string) => {
    let filtered = reports;

    if (query) {
      filtered = filtered.filter(
        (report) =>
          report.location.toLowerCase().includes(query.toLowerCase()) ||
          report.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (type !== "all") {
      filtered = filtered.filter((report) => report.hazardType === type);
    }

    setFilteredReports(filtered);
  };

  const handleReset = () => {
    setSearchQuery("");
    setHazardTypeFilter("all");
    setFilteredReports(reports);
  };

  const handleStatusUpdate = (reportId: string, newStatus: "In Review" | "Resolved") => {
    // In a real app, this would update the backend
    console.log(`Update report ${reportId} to status: ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b-2 border-border bg-card shadow-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-ocean">
                <MapPin className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Hazard Reports</h1>
                <p className="text-sm text-muted-foreground">Monitor and manage reported ocean hazards</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="container mx-auto px-6 py-6">
        <div className="bg-card border-2 border-border rounded-lg p-4 shadow-card">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by location or description..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={hazardTypeFilter} onValueChange={handleHazardTypeFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Hazard Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Oil Spill">Oil Spill</SelectItem>
                <SelectItem value="Cyclone Warning">Cyclone Warning</SelectItem>
                <SelectItem value="Tidal Surge">Tidal Surge</SelectItem>
                <SelectItem value="Marine Debris">Marine Debris</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Map + Table Layout */}
      <div className="container mx-auto px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map Section */}
          <div className="bg-card border-2 border-border rounded-lg shadow-card overflow-hidden">
            <div className="p-4 border-b-2 border-border">
              <h2 className="text-lg font-semibold text-foreground">Live Map View</h2>
              <p className="text-sm text-muted-foreground">Click on pins to view hazard details</p>
            </div>
            <div className="h-[600px]">
              <ReportMap reports={filteredReports} onReportClick={setSelectedReport} />
            </div>
          </div>

          {/* Table Section */}
          <div className="bg-card border-2 border-border rounded-lg shadow-card overflow-hidden">
            <div className="p-4 border-b-2 border-border">
              <h2 className="text-lg font-semibold text-foreground">Reports List</h2>
              <p className="text-sm text-muted-foreground">{filteredReports.length} reports found</p>
            </div>
            <div className="h-[600px] overflow-auto">
              <ReportsTable reports={filteredReports} onViewDetails={setSelectedReport} />
            </div>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <ReportDetailDialog
        report={selectedReport}
        open={!!selectedReport}
        onClose={() => setSelectedReport(null)}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
};

export default Reports;
