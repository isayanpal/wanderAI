import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-xs tracking-[0.18em] uppercase text-wa-accent font-bold mb-6">
            AI Travel Planner
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-[76px] leading-[1.02] font-semibold tracking-tight mb-7">
            Travel,
            <br />
            thoughtfully
            <br />
            <span className="italic text-wa-accent">considered.</span>
          </h1>
          <p className="text-lg leading-relaxed text-wa-muted max-w-[460px] mb-10">
            WanderAI drafts complete, personal itineraries in seconds - the
            right pace, the right budget, the right company. You refine; the
            planning is already done.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <Link to={"/create-trip"}>
              <Button
                size="lg"
                className="rounded-full bg-wa-accent hover:bg-wa-accent-hover text-wa-bg font-bold px-8 h-14 text-base transition-colors duration-200"
              >
                Start planning a trip &rarr;
              </Button>
            </Link>
            <span className="text-sm text-wa-muted-2">
              Ready in 30 seconds.
            </span>
          </div>
        </motion.div>

        <motion.div
          className="relative h-[420px] md:h-[560px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute top-0 right-0 w-[78%] h-[82%] rounded overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
              alt="Golden-hour mountain skyline"
              className="w-full h-full object-cover block"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[52%] h-[46%] rounded overflow-hidden border-[6px] border-wa-bg">
            <img
              src="https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=800&q=80"
              alt="Coastal village from above"
              className="w-full h-full object-cover block"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
