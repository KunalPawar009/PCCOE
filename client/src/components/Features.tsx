import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CloudRain, Navigation, Users, Bell, Heart, Wifi } from "lucide-react";

const features = [
  {
    icon: CloudRain,
    title: "AI Disaster Forecasting",
    description: "Predicts floods, landslides, cyclones using weather + satellite + IoT data with 90% accuracy.",
  },
  {
    icon: Navigation,
    title: "Safe Route Navigation",
    description: "Real-time AI-guided evacuation routes even in low connectivity areas.",
  },
  {
    icon: Users,
    title: "Community Verification",
    description: "Citizens verify and share ground updates via photos or text for real-time intelligence.",
  },
  {
    icon: Bell,
    title: "Hyperlocal Multilingual Alerts",
    description: "Personalized SMS/app/voice alerts in regional languages for every citizen.",
  },
  {
    icon: Heart,
    title: "Post-Disaster Recovery Engine",
    description: "Connects victims to shelters, NGOs, hospitals, and relief resources instantly.",
  },
  {
    icon: Wifi,
    title: "Offline Capability",
    description: "Critical functions work even when internet infrastructure fails during disasters.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Comprehensive <span className="text-primary">Disaster Protection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Six powerful capabilities working together to keep you safe before, during, and after disasters.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover-elevate transition-all duration-300 hover:scale-105" data-testid={`card-feature-${index}`}>
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
