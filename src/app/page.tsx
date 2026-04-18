import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-xl">Swiftbid</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#how-it-works" className="hover:text-gray-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-gray-900 transition-colors">Stories</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/app" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Log in</Link>
            <Link href="/app" className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
              Try free →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            Built for plumbers, roofers, HVAC &amp; electricians
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Stop spending hours<br />
            <span className="text-orange-500">writing quotes.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Describe the job in plain English. Swiftbid generates a professional, itemized proposal in 60 seconds — ready to send to your customer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/app" className="bg-orange-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 w-full sm:w-auto text-center">
              Generate your first quote free →
            </Link>
            <a href="#how-it-works" className="text-gray-500 hover:text-gray-700 transition-colors text-sm">
              See how it works ↓
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-400">No credit card required · Takes 60 seconds</p>
        </div>

        {/* Demo preview */}
        <div className="max-w-3xl mx-auto mt-16 bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-xl">
          <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-sm text-gray-400">Swiftbid — Quote Generator</span>
          </div>
          <div className="p-6 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Job Description</p>
              <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-600 leading-relaxed">
                &ldquo;Replace a 5-ton Carrier AC unit on a 2,400 sq ft home. Needs new refrigerant lines, disconnect box, and thermostat. Two-story house, attic unit.&rdquo;
              </div>
              <button className="mt-4 bg-orange-500 text-white w-full py-3 rounded-lg text-sm font-semibold">
                ⚡ Generate Quote
              </button>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Generated Proposal</p>
              <div className="space-y-2 text-sm">
                {[
                  { item: "5-ton Carrier AC Unit (24ACC636A003)", price: "$2,890" },
                  { item: "Refrigerant Lines (25 ft set)", price: "$320" },
                  { item: "Disconnect Box 60A", price: "$85" },
                  { item: "Honeywell T6 Thermostat", price: "$145" },
                  { item: "Labor & Installation (8 hrs)", price: "$960" },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center py-1.5 border-b border-gray-100">
                    <span className="text-gray-700 text-xs">{row.item}</span>
                    <span className="font-semibold text-gray-900 text-xs">{row.price}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-orange-500 text-lg">$4,400</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-10 border-y border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400 mb-6">Trusted by trade contractors across the US</p>
          <div className="flex flex-wrap justify-center gap-10 items-center">
            {["HVAC Pros", "Roofing Co.", "Plumbing LLC", "Electric Inc.", "Remodelers"].map((name) => (
              <span key={name} className="text-gray-400 font-semibold text-sm">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { stat: "60s", label: "Average quote time" },
            { stat: "4 hrs", label: "Saved per day" },
            { stat: "32%", label: "More bids won" },
            { stat: "$0", label: "Setup cost" },
          ].map(({ stat, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-orange-500">{stat}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">From job to quote in 3 steps</h2>
            <p className="text-gray-500">No templates. No spreadsheets. Just describe the job.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                icon: "🔧",
                title: "Describe the job",
                desc: "Type or speak what needs to be done. Include the scope, location, and any special requirements.",
              },
              {
                step: "2",
                icon: "⚡",
                title: "AI builds the quote",
                desc: "Swiftbid identifies materials, quantities, and labor — priced accurately for your trade and region.",
              },
              {
                step: "3",
                icon: "📤",
                title: "Send instantly",
                desc: "Review, adjust margins, and send a professional PDF to your customer. Follow-ups are automatic.",
              },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-lg mb-4">
                  {icon}
                </div>
                <div className="text-xs text-orange-500 font-bold mb-2">STEP {step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain killer */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for the guy in the truck</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Not for project managers with accounting degrees. For the owner-operator who just wants to get paid and get to the next job.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { before: "Spend 3 hours in Excel after every job visit", after: "60-second AI quote from your phone" },
              { before: "Generic templates that look unprofessional", after: "Custom branded proposals customers trust" },
              { before: "Forget to follow up — lose the job", after: "Automatic follow-up if customer doesn't respond" },
              { before: "No idea if your pricing is competitive", after: "Regional pricing suggestions for your trade" },
            ].map(({ before, after }) => (
              <div key={before} className="bg-white rounded-xl border border-gray-100 p-5 flex gap-4">
                <div>
                  <p className="text-sm text-gray-400 line-through mb-2">✕ &nbsp;{before}</p>
                  <p className="text-sm text-gray-700 font-medium">✓ &nbsp;{after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What contractors are saying</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Used to spend every Sunday evening writing quotes. Now I send them from the job site. My close rate went up 30%.",
                name: "Mike T.",
                trade: "HVAC Contractor, TX",
              },
              {
                quote: "I was losing bids to guys who looked more professional. Swiftbid makes my one-man shop look like a real company.",
                name: "Dave R.",
                trade: "Residential Electrician, FL",
              },
              {
                quote: "The auto follow-up alone is worth the money. I used to forget to call back. Now the system does it for me.",
                name: "Carlos M.",
                trade: "Plumbing LLC, CA",
              },
            ].map(({ quote, name, trade }) => (
              <div key={name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-orange-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-xs text-gray-400">{trade}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Simple pricing</h2>
            <p className="text-gray-500">One more job won pays for the whole year.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Solo",
                price: "$49",
                period: "/month",
                desc: "Perfect for owner-operators",
                features: ["Unlimited AI quotes", "PDF export & email send", "Auto follow-up reminders", "Quote history & tracking", "Mobile-friendly"],
                highlighted: false,
              },
              {
                name: "Team",
                price: "$99",
                period: "/month",
                desc: "For growing businesses",
                features: ["Everything in Solo", "Up to 5 team members", "Custom branding & logo", "Regional pricing database", "Priority support"],
                highlighted: true,
              },
            ].map(({ name, price, period, desc, features, highlighted }) => (
              <div
                key={name}
                className={`rounded-2xl p-8 border ${highlighted ? "border-orange-400 bg-orange-50 ring-2 ring-orange-200" : "border-gray-200 bg-white"}`}
              >
                {highlighted && (
                  <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">Most popular</span>
                )}
                <h3 className="text-xl font-bold mb-1">{name}</h3>
                <p className="text-sm text-gray-500 mb-4">{desc}</p>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-bold">{price}</span>
                  <span className="text-gray-400 pb-1">{period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/app"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    highlighted
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
                >
                  Start free trial
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">14-day free trial · No credit card · Cancel anytime</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stop losing jobs to contractors<br />who just look more professional.
          </h2>
          <p className="text-gray-400 mb-8">Generate your first AI-powered quote in the next 60 seconds.</p>
          <Link
            href="/app"
            className="inline-block bg-orange-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-600 transition-all shadow-lg shadow-orange-900/30"
          >
            Try Swiftbid free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-gray-600">Swiftbid</span>
          </div>
          <p>© 2026 Swiftbid. AI-powered quoting for trade contractors.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
