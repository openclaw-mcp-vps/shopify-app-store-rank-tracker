export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Shopify App Store SEO
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track your Shopify app&apos;s search ranking daily
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Monitor your app&apos;s position for target keywords, watch competitors, and get alerted the moment your ranking changes — all on autopilot.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start tracking for $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to start. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["Daily rank snapshots", "Competitor comparison", "Keyword alerts", "Historical charts", "Multi-app support"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-1.5 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$12</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-[#6e7681] text-sm mb-6">Everything you need to dominate Shopify search</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Track up to 10 apps",
              "50 keywords per app",
              "Daily automated scraping",
              "Competitor rank comparison",
              "Email alerts on rank changes",
              "90-day ranking history",
              "CSV export"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#3fb950] font-bold">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get started — $12/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does the rank tracking work?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Every day our system automatically searches the Shopify App Store for your target keywords and records your app&apos;s position. You get a clean dashboard showing position trends over time so you can see what&apos;s working.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">Can I track competitor apps?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Yes. Add any competitor app by its Shopify App Store URL and we&apos;ll track their rankings for the same keywords alongside yours, so you always know where you stand relative to the competition.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">What happens if I cancel?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">You keep access until the end of your billing period. Your historical data is retained for 30 days after cancellation in case you decide to reactivate. No questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#6e7681] text-xs">
        &copy; {new Date().getFullYear()} Shopify App Rank Tracker. All rights reserved.
      </footer>
    </main>
  );
}
