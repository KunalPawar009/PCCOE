import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle, Clock, XCircle, MapPin, MessageSquare, Calendar } from "lucide-react";
import { useState } from "react";

export default function Reports() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const [reports, setReports] = useState([
    {
      id: 1,
      location: "Bihar - Patna, Ward 12",
      reportType: "Flood",
      description: "Water level has risen to 4 feet in residential area. Multiple families stranded.",
      verified: "verified",
      createdAt: "2025-01-10T09:15:00Z",
      reporter: "Citizen #4521",
    },
    {
      id: 2,
      location: "Odisha - Puri Beach Road",
      reportType: "Cyclone Damage",
      description: "Strong winds causing structural damage to coastal buildings. Trees uprooted.",
      verified: "verified",
      createdAt: "2025-01-10T07:30:00Z",
      reporter: "Citizen #8932",
    },
    {
      id: 3,
      location: "Uttarakhand - Chamoli Highway",
      reportType: "Landslide",
      description: "Road blocked by debris. Boulders fallen on NH-58. Traffic completely halted.",
      verified: "pending",
      createdAt: "2025-01-10T06:45:00Z",
      reporter: "Citizen #2341",
    },
    {
      id: 4,
      location: "Assam - Kaziranga Park Area",
      reportType: "Flood",
      description: "Wildlife moving to higher ground. Water entering park boundaries rapidly.",
      verified: "verified",
      createdAt: "2025-01-09T18:20:00Z",
      reporter: "Forest Officer #102",
    },
    {
      id: 5,
      location: "Kerala - Idukki District",
      reportType: "Landslide Warning",
      description: "Visible cracks in hillside. Soil movement detected near residential colony.",
      verified: "pending",
      createdAt: "2025-01-09T15:10:00Z",
      reporter: "Citizen #6754",
    },
    {
      id: 6,
      location: "Maharashtra - Konkan Coast",
      reportType: "Heavy Rainfall",
      description: "Continuous rainfall for 6 hours. Low visibility and waterlogging reported.",
      verified: "rejected",
      createdAt: "2025-01-09T12:30:00Z",
      reporter: "Citizen #3421",
    },
  ]);

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-green-500 text-white">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-500 text-black">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-muted text-muted-foreground">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleVerify = (reportId: number) => {
    setReports(reports.map(r => 
      r.id === reportId ? { ...r, verified: 'verified' } : r
    ));
    console.log('Report verified:', reportId);
  };

  const handleReject = (reportId: number) => {
    setReports(reports.map(r => 
      r.id === reportId ? { ...r, verified: 'rejected' } : r
    ));
    console.log('Report rejected:', reportId);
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
                <h1 className="text-3xl font-bold mb-2" data-testid="text-reports-title">
                  Citizen Reports
                </h1>
                <p className="text-muted-foreground" data-testid="text-reports-subtitle">
                  Ground-level updates and verification from citizens across India
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-500 mb-1">
                      {reports.filter(r => r.verified === 'verified').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Verified Reports</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-yellow-500 mb-1">
                      {reports.filter(r => r.verified === 'pending').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Pending Verification</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">
                      {reports.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Reports</div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4">
                {reports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="hover-elevate transition-all" data-testid={`card-report-${report.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                          <div className="flex items-center gap-3 flex-wrap">
                            {getVerificationBadge(report.verified)}
                            <Badge variant="outline">{report.reportType}</Badge>
                          </div>
                          {report.verified === 'pending' && (
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20"
                                data-testid={`button-verify-${report.id}`}
                                onClick={() => handleVerify(report.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Verify
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                data-testid={`button-reject-${report.id}`}
                                onClick={() => handleReject(report.id)}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <div className="font-semibold">{report.location}</div>
                          </div>

                          <div className="flex items-start gap-2">
                            <MessageSquare className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <p className="text-muted-foreground">{report.description}</p>
                          </div>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(report.createdAt)}</span>
                            </div>
                            <div>
                              <span className="font-medium">Reporter:</span> {report.reporter}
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
