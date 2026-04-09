import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/ mo",
    description: "For early-stage brands testing the waters.",
    features: [
      "50 visualizations / month",
      "1 slab catalog",
      "Widget embed",
      "Community support",
    ],
    cta: "Get started free",
    href: "#",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/ mo",
    description: "For growing brands with serious product catalogs.",
    features: [
      "5,000 visualizations / month",
      "Unlimited slab catalogs",
      "Analytics dashboard",
      "Priority support",
      "Custom branding",
      "API access",
    ],
    cta: "Start Pro trial",
    href: "#",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large-scale brands and distributors.",
    features: [
      "Unlimited visualizations",
      "Dedicated infrastructure",
      "SLA guarantee",
      "SSO / SAML",
      "White-label widget",
      "Dedicated CSM",
    ],
    cta: "Contact sales",
    href: "mailto:sales@tessella.ai",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-4">
        Simple, transparent pricing
      </h2>
      <p className="text-slate-400 text-center max-w-xl mx-auto mb-16">
        No hidden fees. Scale as you grow.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl p-8 flex flex-col gap-6 ${
              plan.highlight
                ? "bg-violet-600 shadow-glow border border-violet-500"
                : "glass"
            }`}
          >
            <div>
              <p className={`text-sm font-semibold ${plan.highlight ? "text-violet-200" : "text-violet-400"}`}>
                {plan.name}
              </p>
              <div className="flex items-end gap-1 mt-2">
                <span className="font-display text-5xl font-extrabold text-white">
                  {plan.price}
                </span>
                <span className="text-slate-300 mb-1">{plan.period}</span>
              </div>
              <p className={`text-sm mt-2 ${plan.highlight ? "text-violet-100" : "text-slate-400"}`}>
                {plan.description}
              </p>
            </div>

            <ul className="flex flex-col gap-2 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <span className="text-green-400">✓</span>
                  <span className={plan.highlight ? "text-white" : "text-slate-300"}>
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                plan.highlight
                  ? "bg-white text-violet-700 hover:bg-violet-50"
                  : "bg-violet-600 hover:bg-violet-500 text-white"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
