import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12 text-center border border-primary/20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience the Future of Disaster Response
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join us in building India's most intelligent and inclusive disaster-safety network.
          </p>
          <Link href="/dashboard">
            <Button size="lg" variant="default" data-testid="button-cta-get-involved">
              Get Involved
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
