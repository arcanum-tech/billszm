import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentId = searchParams.get("payment_id");
  const status = searchParams.get("status");

  if (!paymentId) return NextResponse.json({ error: "Missing payment_id" }, { status: 400 });

  if (status === "success") {
    await supabaseAdmin.from("bill_payments")
      .update({ status: "paid", reference: `BZM-${Date.now()}` })
      .eq("id", paymentId);
    return NextResponse.redirect(new URL(`/confirmation/${paymentId}`, req.url));
  }

  return NextResponse.redirect(new URL(`/confirmation/${paymentId}`, req.url));
}
