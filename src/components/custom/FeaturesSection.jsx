import { MapPinned, Sparkles, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    num: "01",
    icon: Sparkles,
    title: "Personal by default",
    description:
      "Every itinerary is built from your destination, pace, and budget, not a generic template.",
  },
  {
    num: "02",
    icon: MapPinned,
    title: "Real places, real hotels",
    description:
      "Recommendations pull from live location and lodging data, not invented copy.",
  },
  {
    num: "03",
    icon: SlidersHorizontal,
    title: "Ready to revise",
    description:
      "Swap a day, adjust a budget, regenerate a stretch. The plan stays yours to shape.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="mb-14 max-w-xl"
      >
        <div className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-wa-accent">
          <span className="h-px w-8 bg-wa-accent" />
          Why WanderAI
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-semibold leading-[1.1] text-wa-ink">
          Planning that feels <span className="italic text-wa-accent">personal.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {features.map(({ num, icon: Icon, title, description }, index) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-50px" }}
            className="group relative flex flex-col rounded-2xl border border-wa-hairline bg-wa-surface/40 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-wa-muted-2 hover:bg-wa-surface/70"
          >
            <div className="mb-10 flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-wa-accent text-wa-bg">
                <Icon className="size-6" />
              </span>
              <span className="font-serif italic text-4xl leading-none text-wa-hairline transition-colors duration-300 group-hover:text-wa-muted-2">
                {num}
              </span>
            </div>
            <h3 className="mb-2.5 text-xl font-bold text-wa-ink">{title}</h3>
            <p className="text-[15px] leading-relaxed text-wa-muted">{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
