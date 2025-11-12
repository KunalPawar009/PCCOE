import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";

export default function AlertsCard() {
  const alerts = [
    { type: "Flood", count: 2, severity: "high" },
    { type: "Cyclone", count: 1, severity: "critical" },
    { type: "Landslide", count: 3, severity: "medium" },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-destructive text-destructive-foreground";
      case "high": return "bg-orange-500 text-white";
      case "medium": return "bg-yellow-500 text-black";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card data-testid="card-active-alerts">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Active Alerts</CardTitle>
        <AlertTriangle className="h-5 w-5 text-destructive" />
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-md hover-elevate"
            data-testid={`alert-item-${index}`}
          >
            <div className="flex items-center gap-3">
              <Badge className={getSeverityColor(alert.severity)}>
                {alert.type}
              </Badge>
              <span className="text-sm font-medium">{alert.count} Active</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
