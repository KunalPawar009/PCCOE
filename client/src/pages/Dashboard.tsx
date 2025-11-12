import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import AlertsCard from "@/components/AlertsCard";
import LiveMapCard from "@/components/LiveMapCard";
import CitizenReportsCard from "@/components/CitizenReportsCard";
import ResourceTrackerCard from "@/components/ResourceTrackerCard";
import AIForecastChart from "@/components/AIForecastChart";
import { motion } from "framer-motion";

export default function Dashboard() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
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
                <h1 className="text-3xl font-bold mb-2" data-testid="text-dashboard-title">
                  Disaster Management Dashboard
                </h1>
                <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
                  Real-time overview of disaster status and response coordination
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <LiveMapCard />
                <AlertsCard />
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <AIForecastChart />
                <CitizenReportsCard />
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <ResourceTrackerCard />
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
