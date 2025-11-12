import { motion } from "framer-motion";
import aboutImage from "@assets/generated_images/AI_disaster_forecasting_illustration_dab04485.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What is <span className="text-primary">SARVAI</span>?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              SARVAI is an AI-powered disaster forecasting and response system that predicts disasters, issues hyperlocal alerts, and navigates citizens to safety — even offline.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              Combining advanced machine learning with real-time satellite data, weather patterns, and IoT sensors, SARVAI provides unprecedented accuracy in disaster prediction and response coordination.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src={aboutImage} 
              alt="AI Disaster Forecasting Illustration" 
              className="rounded-xl w-full"
              data-testid="img-about-illustration"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
