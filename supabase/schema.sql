-- BillsZM schema

CREATE TABLE IF NOT EXISTS bill_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_phone TEXT NOT NULL,
  user_name TEXT,
  biller TEXT NOT NULL,          -- zesco, lcc, water, dstv, airtel, mtn, multichoice
  account_number TEXT NOT NULL,  -- meter number, account, smartcard, phone
  amount_zmw NUMERIC(10,2) NOT NULL,
  service_fee_zmw NUMERIC(10,2) DEFAULT 2,
  status TEXT DEFAULT 'pending', -- pending, paid, failed
  reference TEXT,                -- payment reference
  created_at TIMESTAMPTZ DEFAULT NOW()
);
