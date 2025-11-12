import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Map } from "lucide-react";
import mapImage from "@assets/generated_images/Dashboard_disaster_map_mock_ad2b0210.png";

export default function LiveMapCard() {
  return (
    <Card className="lg:col-span-2" data-testid="card-live-map">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Live Disaster Map</CardTitle>
        <Map className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden">
          <img 
            src={mapImage} 
            alt="India Disaster Map" 
            className="w-full h-full object-cover"
            data-testid="img-disaster-map"
          />
          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-md text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
              <span className="font-medium">6 Active Zones</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
