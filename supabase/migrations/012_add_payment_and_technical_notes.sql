ALTER TABLE bookings ADD COLUMN IF NOT EXISTS technical_notes TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'pending';

-- Add comment for documentation
COMMENT ON COLUMN bookings.technical_notes IS 'Technical formulas or notes for the service (e.g. hair dye formula)';
COMMENT ON COLUMN bookings.payment_status IS 'Status of the payment: pending, paid, refunded';
