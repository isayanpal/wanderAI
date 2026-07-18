import { motion } from "motion/react";

const features = [
  {
    num: "01",
    title: "Personal by default",
    description:
      "Every itinerary is built from your destination, pace, and budget, not a generic template.",
  },
  {
    num: "02",
    title: "Real places, real hotels",
    description:
      "Recommendations pull from live location and lodging data, not invented copy.",
  },
  {
    num: "03",
    title: "Ready to revise",
    description:
      "Swap a day, adjust a budget, regenerate a stretch. The plan stays yours to shape.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
        {features.map((feature, index) => (
          <motion.div
            key={feature.num}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="font-serif italic text-4xl text-wa-hairline mb-4">
              {feature.num}
            </div>
            <h3 className="text-xl font-bold text-wa-ink mb-2">
              {feature.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-wa-muted">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
