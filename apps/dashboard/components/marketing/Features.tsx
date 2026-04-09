const features = [
  {
    icon: "Detection",
    title: "AI Floor Detection",
    description: "Identifies floor, wall, and countertop regions in uploaded photos.",
  },
  {
    icon: "Render",
    title: "True-to-life Rendering",
    description: "Perspective-correct compositing with lighting and shadow matching.",
  },
  {
    icon: "Widget",
    title: "Shadow DOM Widget",
    description: "Zero CSS bleed and works on Shopify, WordPress, and custom sites.",
  },
  {
    icon: "Analytics",
    title: "Conversion Analytics",
    description: "Track which slabs get visualized most and how they impact conversions.",
  },
  {
    icon: "API",
    title: "API-First Design",
    description: "REST API with API key auth for custom integrations.",
  },
  {
    icon: "CDN",
    title: "CDN-Backed Catalog",
    description: "Optimized image delivery worldwide through Cloudinary.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Everything your brand needs</h2>
      <p className="text-slate-400 text-center max-w-xl mx-auto mb-16">
        Tessella is purpose-built for stone and tile brands that want to close more sales online.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon, title, description }) => (
          <div
            key={title}
            className="glass rounded-2xl p-6 flex flex-col gap-3 hover:bg-white/[0.06] transition-all hover:scale-[1.02]"
          >
            <span className="text-sm text-violet-300 uppercase tracking-wider">{icon}</span>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
