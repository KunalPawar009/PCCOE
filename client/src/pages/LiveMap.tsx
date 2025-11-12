import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { AlertCircle, MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useState } from "react";

// Fix default marker icon issue with Leaflet in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function LiveMap() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const activeZones = [
    { id: 1, type: "Flood", location: "Bihar - Patna District", severity: "critical", lat: 25.5941, lng: 85.1376 },
    { id: 2, type: "Cyclone", location: "Odisha - Puri District", severity: "high", lat: 19.8135, lng: 85.8312 },
    { id: 3, type: "Landslide", location: "Uttarakhand - Chamoli", severity: "medium", lat: 30.4088, lng: 79.3201 },
    { id: 4, type: "Flood", location: "Assam - Kaziranga", severity: "high", lat: 26.5775, lng: 93.1711 },
    { id: 5, type: "Landslide", location: "Kerala - Idukki", severity: "medium", lat: 9.9189, lng: 77.1025 },
    { id: 6, type: "Landslide", location: "Himachal Pradesh - Kinnaur", severity: "medium", lat: 31.6042, lng: 78.3679 },
  ];

  const [selectedZone, setSelectedZone] = useState<number | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return { badge: "bg-destructive text-destructive-foreground", circle: "#ef4444" };
      case "high": return { badge: "bg-orange-500 text-white", circle: "#f97316" };
      case "medium": return { badge: "bg-yellow-500 text-black", circle: "#eab308" };
      default: return { badge: "bg-muted text-muted-foreground", circle: "#6b7280" };
    }
  };

  const getRadius = (severity: string) => {
    switch (severity) {
      case "critical": return 50000;
      case "high": return 35000;
      case "medium": return 25000;
      default: return 15000;
    }
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-7xl mx-auto space-y-6"
            >
              <div>
                <h1 className="text-3xl font-bold mb-2" data-testid="text-map-title">
                  Live Disaster Map
                </h1>
                <p className="text-muted-foreground" data-testid="text-map-subtitle">
                  Real-time visualization of active disaster zones across India
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2" data-testid="card-main-map">
                  <CardContent className="p-0">
                    <div className="relative w-full h-[600px] rounded-lg overflow-hidden">
                      <MapContainer
                        center={[23.5937, 78.9629]}
                        zoom={5}
                        style={{ height: '100%', width: '100%' }}
                        className="z-0"
                      >
                        <TileLayer
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        
                        {activeZones.map((zone) => {
                          const colors = getSeverityColor(zone.severity);
                          return (
                            <div key={zone.id}>
                              <Circle
                                center={[zone.lat, zone.lng]}
                                radius={getRadius(zone.severity)}
                                pathOptions={{
                                  fillColor: colors.circle,
                                  fillOpacity: 0.2,
                                  color: colors.circle,
                                  weight: 2,
                                }}
                              />
                              <Marker
                                position={[zone.lat, zone.lng]}
                                eventHandlers={{
                                  click: () => {
                                    setSelectedZone(zone.id);
                                    console.log('Zone selected:', zone);
                                  },
                                }}
                              >
                                <Popup>
                                  <div className="p-2">
                                    <div className="font-bold text-base mb-2">{zone.type}</div>
                                    <div className="text-sm mb-2">{zone.location}</div>
                                    <div className="text-xs text-muted-foreground mb-2">
                                      {zone.lat.toFixed(4)}°N, {zone.lng.toFixed(4)}°E
                                    </div>
                                    <div className={`inline-block px-2 py-1 rounded text-xs ${getSeverityColor(zone.severity).badge}`}>
                                      {zone.severity.toUpperCase()}
                                    </div>
                                  </div>
                                </Popup>
                              </Marker>
                            </div>
                          );
                        })}
                      </MapContainer>
                      
                      <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-3 rounded-lg space-y-2 z-[1000]">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
                          <span className="font-semibold">{activeZones.length} Active Zones</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last updated: Just now
                        </div>
                      </div>
                      
                      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-3 rounded-lg z-[1000]">
                        <div className="text-xs font-medium mb-2">Legend</div>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-destructive rounded-full"></div>
                            <span>Critical</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                            <span>High</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span>Medium</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="card-active-zones">
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
                    <CardTitle className="text-xl font-semibold">Active Zones</CardTitle>
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  </CardHeader>
                  <CardContent className="space-y-3 max-h-[550px] overflow-y-auto">
                    {activeZones.map((zone) => {
                      const colors = getSeverityColor(zone.severity);
                      return (
                        <div
                          key={zone.id}
                          className={`p-4 bg-muted/50 rounded-lg hover-elevate cursor-pointer transition-all ${
                            selectedZone === zone.id ? 'ring-2 ring-primary' : ''
                          }`}
                          data-testid={`zone-item-${zone.id}`}
                          onClick={() => {
                            setSelectedZone(zone.id);
                            console.log('Zone selected:', zone);
                          }}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <Badge className={colors.badge}>
                              {zone.type}
                            </Badge>
                            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          </div>
                          <div className="text-sm font-medium mb-1">{zone.location}</div>
                          <div className="text-xs text-muted-foreground">
                            {zone.lat.toFixed(4)}°N, {zone.lng.toFixed(4)}°E
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
