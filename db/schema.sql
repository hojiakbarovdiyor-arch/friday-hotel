CREATE TABLE IF NOT EXISTS booking_requests (
  id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'declined')),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  arrival_location TEXT NOT NULL,
  arrival_time TEXT NOT NULL,
  contact_method TEXT NOT NULL,
  room TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER NOT NULL CHECK (nights > 0),
  guests INTEGER NOT NULL CHECK (guests > 0),
  price_per_night BIGINT NOT NULL CHECK (price_per_night >= 0),
  estimated_total BIGINT NOT NULL CHECK (estimated_total >= 0),
  breakfast_included BOOLEAN NOT NULL DEFAULT TRUE,
  transfer TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS booking_requests_created_at_idx ON booking_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS booking_requests_check_in_idx ON booking_requests (check_in);
CREATE INDEX IF NOT EXISTS booking_requests_room_idx ON booking_requests (room);
CREATE INDEX IF NOT EXISTS booking_requests_status_idx ON booking_requests (status);
