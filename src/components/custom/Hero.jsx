import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const sampleStops = ["Alfama morning walk", "Belem Tower", "LX Factory dinner"];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const float = reduceMotion
    ? {}
    : { animate: { y: [0, -8, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } };

  return (
    <section className="relative pt-10 md:pt-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-wa-hairline bg-wa-surface/70 px-4 py-1.5 mb-7 text-[11px] tracking-[0.18em] uppercase text-wa-accent font-bold">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-wa-accent" />
            </span>
            AI Travel Planner
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-[76px] leading-[1.02] font-semibold tracking-tight mb-7">
            Travel,
            <br />
            thoughtfully
            <br />
            <span className="italic text-wa-accent">considered.</span>
          </h1>

          <p className="text-lg leading-relaxed text-wa-muted max-w-[480px] mb-10">
            WanderAI drafts complete, personal itineraries in seconds - the
            right pace, the right budget, the right company. You refine; the
            planning is already done.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link to={"/create-trip"}>
              <Button
                size="lg"
                className="group rounded-full bg-wa-accent hover:bg-wa-accent-hover text-wa-bg font-bold pl-8 pr-6 h-14 text-base shadow-[0_14px_30px_-14px_rgba(8,112,122,0.7)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Start planning a trip
                <ArrowRight className="!size-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-wa-ink hover:text-wa-accent transition-colors duration-200"
            >
              See how it works
              <ArrowDown className="size-4" />
            </a>
          </div>
          <p className="mt-5 text-sm text-wa-muted-2">Ready in 30 seconds.</p>
        </motion.div>

        <motion.div
          className="relative h-[440px] md:h-[580px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute top-0 right-0 w-[80%] h-[80%] rounded-3xl overflow-hidden shadow-[0_30px_60px_-30px_rgba(15,47,58,0.45)]">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
              alt="Golden-hour mountain skyline"
              className="w-full h-full object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wa-ink/25 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-wa-bg/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-wa-ink backdrop-blur">
              <Sparkles className="size-3.5 text-wa-accent" />
              AI-drafted
            </span>
          </div>

          <div className="absolute bottom-0 left-0 w-[50%] h-[42%] rounded-2xl overflow-hidden border-[6px] border-wa-bg shadow-[0_24px_48px_-28px_rgba(15,47,58,0.5)]">
            <img
              src="https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=800&q=80"
              alt="Coastal village from above"
              className="w-full h-full object-cover block"
            />
          </div>

          <motion.div
            className="absolute bottom-6 right-0 w-[240px] sm:w-[264px] rounded-2xl border border-wa-hairline bg-wa-bg/95 p-5 shadow-[0_28px_56px_-24px_rgba(15,47,58,0.45)] backdrop-blur"
            {...float}
          >
            <div className="flex items-baseline justify-between mb-4">
              <span className="font-serif italic text-lg font-semibold text-wa-ink">
                Day 1 &middot; Lisbon
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-wa-muted-2">
                Sample
              </span>
            </div>
            <ol className="relative space-y-3.5">
              <span className="absolute left-[11px] top-3 bottom-3 w-px bg-wa-hairline" aria-hidden="true" />
              {sampleStops.map((stop, i) => (
                <li key={stop} className="relative flex items-center gap-3 text-[13px] font-semibold text-wa-ink">
                  <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-wa-accent text-[11px] font-bold text-wa-bg">
                    {i + 1}
                  </span>
                  {stop}
                </li>
              ))}
            </ol>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
