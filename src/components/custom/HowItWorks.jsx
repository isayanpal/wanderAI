import { motion } from "motion/react";
import { ArrowRight, Calendar, MapPin, Search, Sparkles } from "lucide-react";

const steps = [
  {
    icon: <Search className="h-6 w-6 text-wa-accent" />,
    title: "Share Preferences",
    description: "Tell us about your travel style, interests, and budget.",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-wa-accent" />,
    title: "Get Recommendations",
    description: "Our AI suggests personalized destinations and activities.",
  },
  {
    icon: <Calendar className="h-6 w-6 text-wa-accent" />,
    title: "Customize Itinerary",
    description: "Fine-tune your trip with easy drag-and-drop tools.",
  },
  {
    icon: <MapPin className="h-6 w-6 text-wa-accent" />,
    title: "Start Traveling",
    description: "Access your plan anywhere and enjoy your journey.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative">
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs tracking-[0.18em] uppercase text-wa-accent font-bold mb-3 block">
            Simple Process
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6 text-wa-ink">
            How it works
          </h2>
          <p className="text-lg text-wa-muted max-w-2xl mx-auto">
            From planning to exploring, we make every step seamless and
            exciting.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-px bg-wa-hairline -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true }}
              className="relative group h-full"
            >
              <div className="flex flex-col items-center text-center h-full">
                {/* Icon Circle */}
                <div className="w-20 h-20 rounded bg-wa-surface border border-wa-hairline flex items-center justify-center mb-6 relative z-10">
                  {step.icon}
                  <div className="absolute -bottom-3 bg-wa-bg border border-wa-hairline text-wa-muted text-xs font-bold px-2 py-1 rounded-full">
                    0{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="w-full flex-1 flex flex-col justify-start">
                  <h3 className="text-xl font-bold mb-3 text-wa-ink">
                    {step.title}
                  </h3>
                  <p className="text-wa-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Arrow for mobile/tablet flow indication, hidden on desktop last item */}
              {index < steps.length - 1 && (
                <div className="lg:hidden absolute top-28 left-1/2 -translate-x-1/2 text-wa-hairline">
                  <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
