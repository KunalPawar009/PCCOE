import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function ResourceTrackerCard() {
  const resources = [
    { name: "Shelters", available: 45, total: 50 },
    { name: "Ambulances", available: 28, total: 35 },
    { name: "Food Stock", available: 1200, total: 1500 },
  ];

  return (
    <Card data-testid="card-resource-tracker">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Resource Tracker</CardTitle>
        <Package className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent className="space-y-4">
        {resources.map((resource, index) => (
          <div key={index} className="space-y-2" data-testid={`resource-item-${index}`}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{resource.name}</span>
              <span className="text-muted-foreground">
                {resource.available}/{resource.total}
              </span>
            </div>
            <Progress value={(resource.available / resource.total) * 100} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
