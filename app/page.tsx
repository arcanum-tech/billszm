import Link from "next/link";

const BILLERS = [
  { id: "zesco",       label: "ZESCO",         icon: "⚡", desc: "Electricity token & bill payment",     color: "#fbbf24" },
  { id: "lcc",         label: "LCC Rates",     icon: "🏘",  desc: "Lusaka City Council rates & levies",  color: "#60a5fa" },
  { id: "water",       label: "LWSC Water",    icon: "💧", desc: "Lusaka Water & Sewerage Corporation",  color: "#38bdf8" },
  { id: "dstv",        label: "DStv",          icon: "📺", desc: "DStv & GOtv subscription renewal",     color: "#a78bfa" },
  { id: "airtel",      label: "Airtel",        icon: "📱", desc: "Airtel airtime & data bundles",        color: "#f87171" },
  { id: "mtn",         label: "MTN",           icon: "📡", desc: "MTN airtime & data bundles",           color: "#fbbf24" },
  { id: "multichoice", label: "MultiChoice",   icon: "🎬", desc: "MultiChoice subscription",            color: "#34d399" },
  { id: "school",      label: "School Fees",   icon: "🎓", desc: "Pay school fees directly",            color: "#fb923c" },
];

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#f0fdfa", fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <header style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }} className="text-white px-6 py-4 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(255,255,255,0.2)" }}>💳</div>
            <div>
              <h1 className="text-xl font-black tracking-tight leading-none">BillsZM</h1>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>Pay All Your Bills 🇿🇲</p>
            </div>
          </div>
          <Link href="/history" className="text-xs font-bold px-4 py-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
            Payment History →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }} className="text-white px-6 pt-10 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4" style={{ background: "rgba(255,255,255,0.15)" }}>
            ⚡ Fast · Reliable · MTN MoMo
          </div>
          <h2 className="text-4xl font-black mb-3 leading-tight">
            All your bills.<br />
            <span style={{ color: "#99f6e4" }}>One place.</span>
          </h2>
          <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.8)" }}>
            ZESCO · LCC · Water · DStv · Airtel · MTN — pay instantly via MTN MoMo. Just ZMW 2 service fee per payment.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            {["No account needed", "Pay in 30 seconds", "ZMW 2 service fee", "Instant confirmation"].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(255,255,255,0.2)" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Billers grid */}
      <section className="max-w-5xl mx-auto px-6 py-10 -mt-4">
        <h3 className="text-xl font-black text-gray-800 mb-2">Choose a Service</h3>
        <p className="text-sm text-gray-500 mb-6">ZMW 2 service fee added per payment</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {BILLERS.map((b) => (
            <Link key={b.id} href={`/pay/${b.id}`}
              className="bg-white rounded-2xl p-5 border border-teal-100 shadow-sm hover:shadow-lg hover:border-teal-300 transition-all group text-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3"
                style={{ background: `${b.color}20` }}>
                {b.icon}
              </div>
              <p className="font-black text-gray-900 text-sm mb-1 group-hover:text-teal-700 transition-colors">{b.label}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 pb-10">
        <div className="bg-white rounded-2xl p-8 border border-teal-100 shadow-sm">
          <h3 className="text-xl font-black text-gray-800 mb-6 text-center">How it works</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { icon: "💳", title: "Pick a biller", desc: "Choose ZESCO, water, DStv or any service" },
              { icon: "🔢", title: "Enter account", desc: "Meter number, smartcard ID or phone" },
              { icon: "💰", title: "Enter amount", desc: "Choose how much to pay" },
              { icon: "✅", title: "Pay & done", desc: "MTN MoMo payment, instant confirmation" },
            ].map((s) => (
              <div key={s.title} className="text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mx-auto mb-3"
                  style={{ background: "linear-gradient(135deg,#ccfbf1,#99f6e4)" }}>
                  {s.icon}
                </div>
                <p className="font-black text-gray-800 text-sm mb-1">{s.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-xs" style={{ background: "#111827", color: "#9ca3af" }}>
        <p className="text-white font-black text-base mb-1">BillsZM 💳</p>
        <p className="mb-1">Powered by <span style={{ color: "#99f6e4" }}>ARCANUM TECH LIMITED</span> · TPIN: 2003723894 · Lusaka, Zambia</p>
        <p style={{ color: "#6b7280" }}>ZMW 2 service fee per transaction. Payments processed via MTN MoMo.</p>
      </footer>
    </div>
  );
}
