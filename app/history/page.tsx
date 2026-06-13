"use client";

import { useState } from "react";
import Link from "next/link";

const ICONS: Record<string, string> = {
  zesco: "⚡", lcc: "🏘", water: "💧", dstv: "📺",
  airtel: "📱", mtn: "📡", multichoice: "🎬", school: "🎓",
};

export default function HistoryPage() {
  const [phone, setPhone] = useState("");
  const [payments, setPayments] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`/api/payments?phone=${encodeURIComponent(phone)}`);
    const data = await res.json();
    setPayments(data.payments ?? []);
    setSearched(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen" style={{ background: "#f0fdfa" }}>
      <header style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }} className="text-white px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link href="/" className="text-teal-200 hover:text-white text-sm">← Back</Link>
          <h1 className="text-lg font-black">Payment History</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-5">
        <form onSubmit={search} className="bg-white rounded-2xl p-5 border border-teal-100 shadow-sm flex gap-3">
          <input value={phone} onChange={(e) => setPhone(e.target.value)} required
            placeholder="Enter your phone number"
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 bg-gray-50" />
          <button type="submit" disabled={loading}
            className="text-white font-black px-5 py-2.5 rounded-xl text-sm disabled:opacity-50"
            style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }}>
            {loading ? "..." : "Search"}
          </button>
        </form>

        {searched && !payments.length && (
          <div className="text-center py-10 text-gray-400">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-sm">No payments found for this number.</p>
          </div>
        )}

        {payments.map((p: any) => (
          <Link key={p.id} href={`/confirmation/${p.id}`}
            className="block bg-white rounded-2xl p-4 border border-teal-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{ICONS[p.biller] ?? "💳"}</span>
                <div>
                  <p className="font-black text-gray-800 text-sm">{p.biller.toUpperCase()}</p>
                  <p className="text-xs text-gray-500">Acct: {p.account_number} · {new Date(p.created_at).toLocaleDateString("en-ZM")}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-sm" style={{ color: "#0f766e" }}>ZMW {(Number(p.amount_zmw) + Number(p.service_fee_zmw)).toFixed(2)}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.status === "paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {p.status}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </main>
    </div>
  );
}
