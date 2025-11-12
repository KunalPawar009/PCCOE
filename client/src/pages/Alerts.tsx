import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { AlertTriangle, Plus, MapPin, Clock, Users } from "lucide-react";
import { useState } from "react";

export default function Alerts() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "Flood",
      severity: "critical",
      location: "Bihar - Patna District",
      description: "Heavy rainfall causing severe flooding in low-lying areas. Water levels rising rapidly.",
      affectedDistricts: 5,
      status: "active",
      createdAt: "2025-01-10T08:30:00Z",
    },
    {
      id: 2,
      type: "Cyclone",
      severity: "high",
      location: "Odisha - Puri District",
      description: "Cyclonic storm approaching coast. Wind speeds expected to reach 120 km/h.",
      affectedDistricts: 8,
      status: "active",
      createdAt: "2025-01-10T06:15:00Z",
    },
    {
      id: 3,
      type: "Landslide",
      severity: "medium",
      location: "Uttarakhand - Chamoli",
      description: "Risk of landslides due to heavy monsoon rainfall in hilly terrain.",
      affectedDistricts: 3,
      status: "active",
      createdAt: "2025-01-09T18:45:00Z",
    },
    {
      id: 4,
      type: "Flood",
      severity: "high",
      location: "Assam - Kaziranga",
      description: "Brahmaputra river overflowing. Wildlife sanctuary partially submerged.",
      affectedDistricts: 6,
      status: "monitoring",
      createdAt: "2025-01-09T12:20:00Z",
    },
    {
      id: 5,
      type: "Landslide",
      severity: "medium",
      location: "Kerala - Idukki",
      description: "Soil saturation detected. Potential for slope failure in mountainous areas.",
      affectedDistricts: 2,
      status: "monitoring",
      createdAt: "2025-01-08T14:30:00Z",
    },
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-destructive text-destructive-foreground";
      case "high": return "bg-orange-500 text-white";
      case "medium": return "bg-yellow-500 text-black";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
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
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-3xl font-bold mb-2" data-testid="text-alerts-title">
                    Disaster Alerts
                  </h1>
                  <p className="text-muted-foreground" data-testid="text-alerts-subtitle">
                    Manage and monitor active disaster alerts across India
                  </p>
                </div>
                <Button 
                  size="default" 
                  data-testid="button-create-alert"
                  onClick={() => console.log('Create new alert')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Alert
                </Button>
              </div>

              <div className="grid gap-4">
                {alerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="hover-elevate transition-all" data-testid={`card-alert-${alert.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                          <div className="flex items-center gap-3 flex-wrap">
                            <Badge className={getSeverityColor(alert.severity)}>
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <Badge className={getStatusColor(alert.status)}>
                              {alert.status}
                            </Badge>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <AlertTriangle className="h-4 w-4" />
                              <span className="font-semibold">{alert.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              data-testid={`button-view-alert-${alert.id}`}
                              onClick={() => console.log('View alert details:', alert)}
                            >
                              View Details
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              data-testid={`button-update-alert-${alert.id}`}
                              onClick={() => console.log('Update alert:', alert)}
                            >
                              Update Status
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-semibold text-lg">{alert.location}</div>
                              <p className="text-muted-foreground mt-1">{alert.description}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>{alert.affectedDistricts} districts affected</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{formatDate(alert.createdAt)}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
