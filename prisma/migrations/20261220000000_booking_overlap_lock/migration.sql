CREATE EXTENSION IF NOT EXISTS btree_gist;

-- A host can never have two CONFIRMED bookings whose time ranges overlap.
-- Cancelled bookings are ignored, so a freed slot can be booked again.
ALTER TABLE "Booking"
ADD CONSTRAINT "booking_no_overlap"
EXCLUDE USING gist (
  "hostId" WITH =,
  tsrange("startTime", "endTime") WITH &&
) WHERE ("status" = 'CONFIRMED');