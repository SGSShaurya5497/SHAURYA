import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-5">
        <span className="font-display text-xl font-bold tracking-tight">
          <span className="gradient-text">Tessella</span>
        </span>
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
          <Link
            href={process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "#"}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl">
        <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-violet-900/50 border border-violet-700/50 text-violet-300 mb-8">
          ✨ Now in beta — free for early adopters
        </span>

        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Let customers see your{" "}
          <span className="gradient-text">stone slabs</span> in their real spaces
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Tessella gives stone and tile brands an AI-powered visualizer that
          embeds anywhere in minutes — no 3D expertise required.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "#"}
            className="px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-lg shadow-glow transition-all hover:scale-105"
          >
            Start for free →
          </Link>
          <Link
            href="#how-it-works"
            className="px-8 py-4 rounded-2xl glass text-slate-200 font-semibold text-lg hover:bg-white/10 transition-all"
          >
            See how it works
          </Link>
        </div>
      </div>

      {/* Mock preview */}
      <div className="mt-20 w-full max-w-5xl mx-auto glass rounded-3xl p-1">
        <div className="w-full h-[420px] rounded-2xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 flex items-center justify-center">
          <span className="text-slate-500 text-sm font-mono">[ Widget Preview ]</span>
        </div>
      </div>
    </section>
  );
}
