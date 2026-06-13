"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";

const BILLER_CONFIG: Record<string, { label: string; icon: string; accountLabel: string; accountPlaceholder: string; minAmount: number }> = {
  zesco:       { label: "ZESCO",        icon: "⚡", accountLabel: "Meter Number",        accountPlaceholder: "e.g. 10012345678",      minAmount: 20 },
  lcc:         { label: "LCC Rates",    icon: "🏘",  accountLabel: "Account Number",      accountPlaceholder: "e.g. LCC-123456",       minAmount: 50 },
  water:       { label: "LWSC Water",   icon: "💧", accountLabel: "Account Number",       accountPlaceholder: "e.g. 0012345",          minAmount: 20 },
  dstv:        { label: "DStv",         icon: "📺", accountLabel: "Smartcard Number",     accountPlaceholder: "e.g. 1234567890",       minAmount: 100 },
  airtel:      { label: "Airtel",       icon: "📱", accountLabel: "Airtel Phone Number",  accountPlaceholder: "e.g. 0977123456",       minAmount: 5 },
  mtn:         { label: "MTN",          icon: "📡", accountLabel: "MTN Phone Number",     accountPlaceholder: "e.g. 0976123456",       minAmount: 5 },
  multichoice: { label: "MultiChoice",  icon: "🎬", accountLabel: "Smartcard Number",     accountPlaceholder: "e.g. 1234567890",       minAmount: 100 },
  school:      { label: "School Fees",  icon: "🎓", accountLabel: "Student / Account No", accountPlaceholder: "e.g. STU-2024-001",     minAmount: 100 },
};

export default function PayPage({ params }: { params: Promise<{ biller: string }> }) {
  const { biller } = use(params);
  const config = BILLER_CONFIG[biller];

  const CACHE_KEY = `billszm_pay_${biller}`;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try { const s = sessionStorage.getItem(CACHE_KEY); if (s) { const d = JSON.parse(s); if (d.name) setName(d.name); if (d.phone) setPhone(d.phone); if (d.account) setAccount(d.account); if (d.amount) setAmount(d.amount); } } catch {}
  }, [CACHE_KEY]);
  useEffect(() => {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ name, phone, account, amount })); } catch {}
  }, [name, phone, account, amount, CACHE_KEY]);

  if (!config) return <div className="p-8 text-center text-red-500">Unknown biller.</div>;

  const total = amount ? parseFloat(amount) + 2 : 0;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");

    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ biller, account_number: account, amount_zmw: parseFloat(amount), user_name: name, user_phone: phone }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error); return; }

    const callbackUrl = encodeURIComponent(
      `https://billszm.vercel.app/api/payment-callback?payment_id=${data.id}&status=success`
    );
    try { sessionStorage.removeItem(CACHE_KEY); } catch {}
    window.location.href = `https://arcanum-payments.vercel.app/pay?app=billszm&product=${encodeURIComponent(config.label + " Payment")}&amount=${total}&callback=${callbackUrl}`;
  }

  const inp = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 bg-gray-50";

  return (
    <div className="min-h-screen" style={{ background: "#f0fdfa" }}>
      <header style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }} className="text-white px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link href="/" className="text-teal-200 hover:text-white text-sm">← Back</Link>
          <h1 className="text-lg font-black">BillsZM 💳</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-4xl">{config.icon}</span>
          <div>
            <h2 className="text-2xl font-black text-gray-900">{config.label}</h2>
            <p className="text-sm text-gray-500">ZMW 2 service fee applies</p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-teal-100 shadow-sm space-y-4">
            <h3 className="font-black text-gray-800">Payment Details</h3>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">{config.accountLabel}</label>
              <input value={account} onChange={(e) => setAccount(e.target.value)} required
                placeholder={config.accountPlaceholder} className={inp} />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Amount to Pay (ZMW)</label>
              <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number"
                min={config.minAmount} step="0.01" required placeholder={`Min ZMW ${config.minAmount}`} className={inp} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-teal-100 shadow-sm space-y-3">
            <h3 className="font-black text-gray-800">Your Details</h3>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required className={inp} />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your MTN MoMo number (e.g. 0976123456)" required className={inp} />
          </div>

          {/* Summary */}
          {amount && (
            <div className="bg-white rounded-2xl p-4 border border-teal-100 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Bill amount</span>
                <span>ZMW {parseFloat(amount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Service fee</span>
                <span>ZMW 2.00</span>
              </div>
              <div className="flex justify-between font-black text-gray-900 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span style={{ color: "#0f766e" }}>ZMW {total.toFixed(2)}</span>
              </div>
            </div>
          )}

          {error && <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">{error}</p>}

          <button type="submit" disabled={loading}
            className="w-full text-white font-black py-4 rounded-xl text-sm disabled:opacity-50 hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }}>
            {loading ? "Processing..." : `Pay ZMW ${total > 0 ? total.toFixed(2) : "..."} via MTN MoMo →`}
          </button>
        </form>
      </main>
    </div>
  );
}
