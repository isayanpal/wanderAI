const stats = [
  "Itineraries in seconds",
  "Real hotel & place data",
  "Budget-aware planning",
  "Built for any crew",
];

const StatStrip = () => {
  return (
    <div className="mt-16 md:mt-24 py-5 border-t border-b border-wa-hairline">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs tracking-[0.12em] uppercase text-wa-muted font-semibold">
        {stats.map((stat, index) => (
          <span key={stat} className="flex items-center gap-8">
            {stat}
            {index < stats.length - 1 && (
              <span className="text-wa-hairline">&middot;</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

export default StatStrip;
