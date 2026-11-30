import { BedDouble, Users, Wallet, Zap } from "lucide-react";

const stats = [
  { icon: Zap, label: "Itineraries in seconds" },
  { icon: BedDouble, label: "Real hotel & place data" },
  { icon: Wallet, label: "Budget-aware planning" },
  { icon: Users, label: "Built for any crew" },
];

const StatStrip = () => {
  return (
    <div className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-wa-hairline bg-wa-hairline">
      {stats.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-4 bg-wa-bg px-6 py-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-wa-surface text-wa-accent">
            <Icon className="size-5" />
          </span>
          <span className="text-sm font-bold leading-snug text-wa-ink">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatStrip;
