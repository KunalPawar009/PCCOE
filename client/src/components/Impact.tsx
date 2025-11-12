import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "90%", label: "Accurate Forecasts" },
  { value: "50%", label: "Faster Evacuations" },
  { value: "100+", label: "Districts Covered" },
  { value: "<10s", label: "Alert Latency" },
];

export default function Impact() {
  return (
    <section id="impact" className="py-20 bg-gradient-to-b from-card to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Smarter Forecasts. <span className="text-primary">Safer Futures.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world impact of AI-powered disaster management across India.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="hover-elevate transition-all duration-300" data-testid={`card-stat-${index}`}>
                <CardContent className="p-8 text-center space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
