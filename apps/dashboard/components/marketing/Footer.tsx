import Link from "next/link";

const links = [
  {
    group: "Product",
    items: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Login", href: "/login" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    group: "Developers",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Catalog", href: "/dashboard/catalog" },
      { label: "Visualizer", href: "/dashboard/visualizer" },
      { label: "Widget", href: "/dashboard/widget" },
    ],
  },
  {
    group: "Company",
    items: [
      { label: "Billing", href: "/dashboard/billing" },
      { label: "Analytics", href: "/dashboard/analytics" },
      { label: "API", href: "http://localhost:4000/health" },
      { label: "Support", href: "mailto:support@tessella.ai" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <span className="text-xl font-bold gradient-text">Tessella</span>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              AI-powered stone visualizer for brands. Let your customers see your slabs in their own spaces.
            </p>
          </div>

          {links.map(({ group, items }) => (
            <div key={group}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">{group}</p>
              <ul className="flex flex-col gap-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-slate-400 hover:text-white text-sm transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">(c) {new Date().getFullYear()} Tessella, Inc. All rights reserved.</p>
          <p className="text-slate-600 text-xs">Built with Turborepo</p>
        </div>
      </div>
    </footer>
  );
}
