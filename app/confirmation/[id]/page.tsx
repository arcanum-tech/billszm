import { supabaseAdmin } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

const ICONS: Record<string, string> = {
  zesco: "⚡", lcc: "🏘", water: "💧", dstv: "📺",
  airtel: "📱", mtn: "📡", multichoice: "🎬", school: "🎓",
};

export default async function ConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: p } = await supabaseAdmin.from("bill_payments").select("*").eq("id", id).single();
  if (!p) return notFound();

  const isPaid = p.status === "paid";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: "#f0fdfa" }}>
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm border border-teal-100 text-center space-y-4">
        <p className="text-5xl">{isPaid ? "✅" : "⏳"}</p>
        <h1 className="text-xl font-black text-gray-900">{isPaid ? "Payment Confirmed!" : "Payment Pending"}</h1>

        <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Service</span>
            <span className="font-bold">{ICONS[p.biller]} {p.biller.toUpperCase()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Account</span>
            <span className="font-bold">{p.account_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Amount paid</span>
            <span className="font-bold" style={{ color: "#0f766e" }}>ZMW {(Number(p.amount_zmw) + Number(p.service_fee_zmw)).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span className="font-bold">{new Date(p.created_at).toLocaleDateString("en-ZM")}</span>
          </div>
          {p.reference && (
            <div className="flex justify-between">
              <span className="text-gray-500">Reference</span>
              <span className="font-bold text-xs">{p.reference}</span>
            </div>
          )}
        </div>

        {!isPaid && (
          <p className="text-xs text-gray-400">Payment is being processed. If your MoMo was debited, it will reflect shortly.</p>
        )}

        <Link href="/" className="block text-white font-black py-3 rounded-xl text-sm"
          style={{ background: "linear-gradient(135deg,#0f766e,#0d5c55)" }}>
          Pay Another Bill →
        </Link>
      </div>
    </div>
  );
}
