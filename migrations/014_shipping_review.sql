ALTER TABLE public.orders
ADD COLUMN IF NOT EXISTS shipping_review_required
BOOLEAN NOT NULL DEFAULT false;
