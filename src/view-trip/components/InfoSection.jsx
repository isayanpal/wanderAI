import ContourBackdrop from "@/components/custom/ContourBackdrop";
import { formatTravelers } from "@/lib/trip";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { Link } from "react-router-dom";

export default function InfoSection({ trip }) {
  const selection = trip?.userSelection;
  const label = selection?.location?.label ?? "";

  const [place, ...rest] = label.split(",");
  const region = rest.join(",").trim();

  const placeCount = useMemo(() => {
    const itinerary = trip?.tripData?.itinerary;
    if (!itinerary) return 0;
    return Object.values(itinerary).reduce(
      (sum, day) => sum + (Array.isArray(day?.places) ? day.places.length : 0),
      0
    );
  }, [trip]);

  const stats = [
    { label: "Duration", value: selection?.noOfDays, unit: selection?.noOfDays == 1 ? "day" : "days" },
    { label: "Places", value: placeCount || "-", unit: placeCount ? "to visit" : "" },
    { label: "Budget", value: selection?.budget ?? "-" },
    { label: "Travelers", value: formatTravelers(selection?.traveler) },
  ];

  return (
    <motion.header
      className="relative overflow-hidden border-b border-wa-hairline pb-9"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <ContourBackdrop
        seed={label}
        className="absolute right-0 top-0 hidden h-full w-[62%] md:block"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-wa-accent">
            <span className="h-px w-8 bg-wa-accent" />
            Your itinerary
          </div>

          <Link
            to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label)}`}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full border border-wa-hairline bg-wa-bg/80 px-4 py-2 text-sm font-semibold text-wa-ink backdrop-blur transition-colors duration-200 hover:border-wa-accent hover:text-wa-accent"
          >
            <MapPin className="size-4" aria-hidden="true" />
            View map
          </Link>
        </div>

        <h1 className="mt-5 max-w-[640px] font-serif text-4xl font-semibold leading-[1.1] md:text-[52px]">
          {place}
          {region && (
            <span className="italic font-medium text-wa-accent">
              {", "}
              {region}
            </span>
          )}
        </h1>

        <dl className="mt-8 grid max-w-[680px] grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-x-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="sm:border-l sm:border-wa-hairline sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-wa-muted-2">
                {stat.label}
              </dt>
              <dd className="font-serif text-2xl font-semibold leading-tight text-wa-ink">
                {stat.value}
                {stat.unit && (
                  <span className="ml-1.5 font-sans text-[13px] font-medium text-wa-muted">
                    {stat.unit}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.header>
  );
}
