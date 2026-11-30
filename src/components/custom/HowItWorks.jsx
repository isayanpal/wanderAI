import { Calendar, MapPin, Search, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Search,
    title: "Share Preferences",
    description: "Tell us about your travel style, interests, and budget.",
  },
  {
    icon: Sparkles,
    title: "Get Recommendations",
    description: "Our AI suggests personalized destinations and activities.",
  },
  {
    icon: Calendar,
    title: "Customize Itinerary",
    description: "Fine-tune your trip with easy drag-and-drop tools.",
  },
  {
    icon: MapPin,
    title: "Start Traveling",
    description: "Access your plan anywhere and enjoy your journey.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-xl">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-wa-accent">
            <span className="h-px w-8 bg-wa-accent" />
            Simple Process
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold leading-[1.1] text-wa-ink">
            How it works
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-wa-muted">
          From planning to exploring, we make every step seamless and exciting.
        </p>
      </motion.div>

      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Dotted route linking the steps (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] right-[12%] top-[3.35rem] hidden border-t-2 border-dashed border-wa-hairline lg:block"
        />

        {steps.map(({ icon: Icon, title, description }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border border-wa-hairline bg-wa-bg p-7 transition-all duration-300 hover:-translate-y-1 hover:border-wa-muted-2"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-xl border border-wa-hairline bg-wa-surface text-wa-accent transition-colors duration-300 group-hover:bg-wa-accent group-hover:text-wa-bg">
                <Icon className="size-6" />
              </span>
              <span className="font-serif italic text-3xl leading-none text-wa-hairline transition-colors duration-300 group-hover:text-wa-muted-2">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mb-2.5 text-lg font-bold text-wa-ink">{title}</h3>
            <p className="text-sm leading-relaxed text-wa-muted">{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
