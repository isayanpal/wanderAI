import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-24 sm:py-32 relative border-t border-wa-hairline">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-semibold mb-6 text-wa-ink tracking-tight">
          Ready to transform <br className="hidden sm:block" />
          <span className="italic text-wa-accent">your travel experience?</span>
        </h2>
        <p className="text-lg md:text-xl text-wa-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          Join thousands of modern travelers who are discovering smarter ways to
          explore the world with WanderAI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to={"/create-trip"}>
            <Button
              size="lg"
              className="w-full sm:w-auto text-base px-8 h-14 rounded-full bg-wa-accent text-wa-bg hover:bg-wa-accent-hover font-bold transition-colors duration-200"
            >
              Start Planning Free
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;
