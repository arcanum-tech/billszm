import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const phone = searchParams.get("phone");
  if (!phone) return NextResponse.json({ error: "Phone required" }, { status: 400 });

  const normalized = phone.replace(/\s+/g, "").replace(/^\+26/, "0").replace(/^26/, "0");
  const { data } = await supabase.from("bill_payments")
    .select("*").eq("user_phone", normalized)
    .order("created_at", { ascending: false });

  return NextResponse.json({ payments: data ?? [] });
}

export async function POST(req: NextRequest) {
  const { biller, account_number, amount_zmw, user_name, user_phone } = await req.json();

  if (!biller || !account_number || !amount_zmw || !user_phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const normalized = user_phone.replace(/\s+/g, "").replace(/^\+26/, "0").replace(/^26/, "0");

  const { data, error } = await supabaseAdmin.from("bill_payments").insert({
    biller, account_number, amount_zmw,
    service_fee_zmw: 2,
    user_name, user_phone: normalized,
    status: "pending",
  }).select("id").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ id: data.id });
}
