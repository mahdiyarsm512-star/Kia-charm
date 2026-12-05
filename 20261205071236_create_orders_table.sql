/*
# Create orders table for KIA CHARM (single-tenant, no auth)

1. New Tables
- `orders`
  - `id` (uuid, primary key)
  - `customer_name` (text, not null)
  - `customer_phone` (text, not null)
  - `shipping_address` (text, not null)
  - `items` (jsonb, not null) — array of {id, name, price, quantity}
  - `total_price` (bigint, not null) — total in Toman
  - `status` (text, not null, default 'pending') — demo order status
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `orders`.
- Grant INSERT to anon + authenticated so guest checkout can save orders.
- Allow anon + authenticated inserts (demo store, no sign-in).
- No read/delete policies for the public: order data is private; service_role can read.

3. Notes
- No payment integration: this is a frontend prototype with demo products.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  shipping_address text NOT NULL,
  items jsonb NOT NULL,
  total_price bigint NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders
FOR INSERT TO anon, authenticated
WITH CHECK (true);
