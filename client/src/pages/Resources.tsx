import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Package, Home, Ambulance, Utensils, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Resources() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const [resources, setResources] = useState([
    { 
      id: 1, 
      name: "Emergency Shelters", 
      available: 45, 
      total: 50, 
      icon: Home,
      location: "Multiple Districts",
      category: "Accommodation"
    },
    { 
      id: 2, 
      name: "Ambulances", 
      available: 28, 
      total: 35, 
      icon: Ambulance,
      location: "Regional Hubs",
      category: "Medical"
    },
    { 
      id: 3, 
      name: "Food Stock (Tons)", 
      available: 1200, 
      total: 1500, 
      icon: Utensils,
      location: "Central Warehouses",
      category: "Supplies"
    },
    { 
      id: 4, 
      name: "Medical Kits", 
      available: 850, 
      total: 1000, 
      icon: Package,
      location: "District Hospitals",
      category: "Medical"
    },
    { 
      id: 5, 
      name: "Rescue Boats", 
      available: 67, 
      total: 80, 
      icon: Package,
      location: "Flood-Prone Areas",
      category: "Equipment"
    },
    { 
      id: 6, 
      name: "Water Purification Units", 
      available: 42, 
      total: 60, 
      icon: Package,
      location: "Mobile Units",
      category: "Supplies"
    },
  ]);

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-500";
    if (percentage >= 50) return "text-yellow-500";
    return "text-destructive";
  };

  const updateResource = (id: number, change: number) => {
    setResources(resources.map(r => {
      if (r.id === id) {
        const newAvailable = Math.max(0, Math.min(r.total, r.available + change));
        return { ...r, available: newAvailable };
      }
      return r;
    }));
    console.log(`Resource ${id} updated by ${change}`);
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
                <h1 className="text-3xl font-bold mb-2" data-testid="text-resources-title">
                  Resource Management
                </h1>
                <p className="text-muted-foreground" data-testid="text-resources-subtitle">
                  Monitor and manage disaster response resources across all regions
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((resource, index) => {
                  const percentage = (resource.available / resource.total) * 100;
                  const Icon = resource.icon;

                  return (
                    <motion.div
                      key={resource.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Card className="hover-elevate transition-all" data-testid={`card-resource-${resource.id}`}>
                        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
                          <CardTitle className="text-lg font-semibold">{resource.name}</CardTitle>
                          <Icon className="h-5 w-5 text-primary" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">{resource.category}</span>
                            <span className="text-xs text-muted-foreground">{resource.location}</span>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium">Available</span>
                              <span className={`font-bold ${getUtilizationColor(percentage)}`}>
                                {resource.available} / {resource.total}
                              </span>
                            </div>
                            <Progress value={percentage} />
                            <div className="text-xs text-muted-foreground text-right">
                              {percentage.toFixed(0)}% Available
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => updateResource(resource.id, -1)}
                              disabled={resource.available === 0}
                              data-testid={`button-decrease-${resource.id}`}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => updateResource(resource.id, 1)}
                              disabled={resource.available === resource.total}
                              data-testid={`button-increase-${resource.id}`}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
