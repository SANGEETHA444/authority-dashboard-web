import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Report } from "@/pages/Reports";

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface ReportMapProps {
  reports: Report[];
  onReportClick: (report: Report) => void;
}

const getMarkerColor = (status: Report["status"]) => {
  switch (status) {
    case "New":
      return "#f59e0b"; // warning color
    case "In Review":
      return "#3b82f6"; // blue
    case "Resolved":
      return "#10b981"; // success color
    default:
      return "#6b7280";
  }
};

export const ReportMap = ({ reports, onReportClick }: ReportMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map only once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([13.0827, 80.2707], 11);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstanceRef.current);
    }

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add new markers
    reports.forEach((report) => {
      const color = getMarkerColor(report.status);
      
      const customIcon = L.divIcon({
        className: "custom-marker",
        html: `
          <div style="
            background-color: ${color};
            width: 30px;
            height: 30px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            <div style="
              transform: rotate(45deg);
              margin-top: 4px;
              margin-left: 4px;
            ">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      });

      const marker = L.marker([report.latitude, report.longitude], { icon: customIcon })
        .addTo(mapInstanceRef.current!)
        .bindPopup(
          `
          <div style="min-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 8px; color: #1a1a1a;">${report.hazardType}</h3>
            <p style="margin-bottom: 4px; color: #4b5563; font-size: 14px;"><strong>Location:</strong> ${report.location}</p>
            <p style="margin-bottom: 4px; color: #4b5563; font-size: 14px;"><strong>Time:</strong> ${report.dateTime}</p>
            <p style="margin-bottom: 8px; color: #4b5563; font-size: 14px;"><strong>Status:</strong> <span style="color: ${color}; font-weight: bold;">${report.status}</span></p>
            <p style="color: #6b7280; font-size: 13px; margin-bottom: 12px;">${report.description.substring(0, 80)}...</p>
            <button 
              onclick="window.dispatchEvent(new CustomEvent('viewReportDetails', { detail: '${report.id}' }))"
              style="
                background-color: #0ea5e9;
                color: white;
                padding: 6px 12px;
                border-radius: 6px;
                border: none;
                cursor: pointer;
                font-size: 14px;
                font-weight: 500;
                width: 100%;
              "
            >
              View Details
            </button>
          </div>
        `,
          { maxWidth: 300 }
        );

      markersRef.current.push(marker);
    });

    // Handle custom event from popup
    const handleViewDetails = (event: any) => {
      const reportId = event.detail;
      const report = reports.find((r) => r.id === reportId);
      if (report) {
        onReportClick(report);
      }
    };

    window.addEventListener("viewReportDetails", handleViewDetails);

    return () => {
      window.removeEventListener("viewReportDetails", handleViewDetails);
    };
  }, [reports, onReportClick]);

  return <div ref={mapRef} className="w-full h-full relative z-0" />;
};
