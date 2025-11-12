import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function AIForecastChart() {
  const data = [
    { time: "00:00", risk: 20 },
    { time: "04:00", risk: 35 },
    { time: "08:00", risk: 45 },
    { time: "12:00", risk: 65 },
    { time: "16:00", risk: 80 },
    { time: "20:00", risk: 70 },
    { time: "24:00", risk: 55 },
  ];

  return (
    <Card className="lg:col-span-2" data-testid="card-ai-forecast">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">AI Risk Forecast</CardTitle>
        <TrendingUp className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="risk" 
              stroke="#2563eb" 
              strokeWidth={2}
              name="Risk Level (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
