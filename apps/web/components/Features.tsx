const features = [
  {
    icon: "🔍",
    title: "AI Floor Detection",
    description:
      "Automatically identifies floor, wall, and countertop regions in customer-uploaded photos.",
  },
  {
    icon: "🎨",
    title: "True-to-life Rendering",
    description:
      "Perspective-correct tile compositing with lighting and shadow matching via Replicate AI.",
  },
  {
    icon: "📦",
    title: "Shadow DOM Widget",
    description:
      "Zero CSS bleed. Works on any website — Shopify, WordPress, custom React apps.",
  },
  {
    icon: "📊",
    title: "Conversion Analytics",
    description:
      "Track which slabs get visualized most and how they drive product page conversions.",
  },
  {
    icon: "🔑",
    title: "API-First Design",
    description:
      "Full REST API with API key auth. Build custom integrations or use our hosted widget.",
  },
  {
    icon: "☁️",
    title: "CDN-Backed Catalog",
    description:
      "Slab images stored on Cloudinary. Optimized delivery worldwide with no extra config.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-4">
        Everything your brand needs
      </h2>
      <p className="text-slate-400 text-center max-w-xl mx-auto mb-16">
        Tessella is purpose-built for stone and tile brands that want to close
        more sales online.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon, title, description }) => (
          <div
            key={title}
            className="glass rounded-2xl p-6 flex flex-col gap-3 hover:bg-white/[0.06] transition-all hover:scale-[1.02]"
          >
            <span className="text-3xl">{icon}</span>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
