import Link from "next/link";

const links = [
  {
    group: "Product",
    items: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    group: "Developers",
    items: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs/api" },
      { label: "Widget Guide", href: "/docs/widget" },
      { label: "GitHub", href: "https://github.com" },
    ],
  },
  {
    group: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <span className="font-display text-xl font-bold gradient-text">
              Tessella
            </span>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              AI-powered stone visualizer for brands. Let your customers see
              your slabs in their own spaces.
            </p>
          </div>

          {links.map(({ group, items }) => (
            <div key={group}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
                {group}
              </p>
              <ul className="flex flex-col gap-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Tessella, Inc. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built with ❤ and Turborepo
          </p>
        </div>
      </div>
    </footer>
  );
}
