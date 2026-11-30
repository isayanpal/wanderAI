import ContourBackdrop from "@/components/custom/ContourBackdrop";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="pb-24 sm:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-wa-ink px-8 py-16 text-center sm:px-16 sm:py-24"
      >
        <ContourBackdrop
          seed="wanderai-cta"
          fade="none"
          showCentre={false}
          ringClass="stroke-wa-bg"
          majorClass="stroke-wa-bg"
          className="absolute inset-0 h-full w-full opacity-[0.12]"
        />

        <div className="relative">
          <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-wa-bg md:text-5xl lg:text-6xl">
            Ready to transform <br className="hidden sm:block" />
            <span className="italic text-wa-surface">your travel experience?</span>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-wa-hairline md:text-xl">
            Join thousands of modern travelers who are discovering smarter ways to
            explore the world with WanderAI.
          </p>

          <Link to={"/create-trip"} className="inline-block">
            <Button
              size="lg"
              className="group h-14 rounded-full bg-wa-bg pl-8 pr-6 text-base font-bold text-wa-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-wa-surface"
            >
              Start Planning Free
              <ArrowRight className="!size-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;
