const steps = [
  {
    step: "01",
    title: "Upload your catalog",
    description:
      "Add your stone slab images and metadata through our brand dashboard in seconds.",
  },
  {
    step: "02",
    title: "Embed the widget",
    description:
      "Drop a single <script> tag onto your product pages. The widget runs inside a Shadow DOM — zero CSS conflicts.",
  },
  {
    step: "03",
    title: "AI does the rest",
    description:
      "Customers upload a room photo and our AI composites your slab realistically onto their floor, walls, or countertop.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-4">
        Up and running in{" "}
        <span className="gradient-text">under 10 minutes</span>
      </h2>
      <p className="text-slate-400 text-center max-w-xl mx-auto mb-16">
        No complex integrations. No 3D artists. Just copy, paste, and convert.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map(({ step, title, description }) => (
          <div
            key={step}
            className="glass rounded-3xl p-8 flex flex-col gap-4 hover:bg-white/[0.06] transition-colors"
          >
            <span className="text-5xl font-display font-extrabold gradient-text">
              {step}
            </span>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-slate-400 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
