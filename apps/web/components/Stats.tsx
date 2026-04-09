const stats = [
  { value: "10 min", label: "Average integration time" },
  { value: "3×", label: "Higher engagement vs static images" },
  { value: "99.9%", label: "API uptime SLA" },
  { value: "180+", label: "Countries served via CDN" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="glass rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col gap-1">
            <span className="font-display text-4xl font-extrabold gradient-text">
              {value}
            </span>
            <span className="text-sm text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
