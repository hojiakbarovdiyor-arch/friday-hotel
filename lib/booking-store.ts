import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { neon } from "@neondatabase/serverless";
import type { BookingRecord, BookingStatus, NewBookingRecord } from "@/data/booking-record";

type BookingRow = {
  id: string;
  created_at: string | Date;
  status: BookingStatus;
  name: string;
  phone: string;
  email: string;
  arrival_location: string;
  arrival_time: string;
  contact_method: string;
  room: string;
  check_in: string | Date;
  check_out: string | Date;
  nights: number;
  guests: number;
  price_per_night: string | number;
  estimated_total: string | number;
  breakfast_included: boolean | number;
  transfer: string;
  notes: string;
  language: string;
};

type LocalDatabaseGlobal = typeof globalThis & {
  fridayHotelBookingDatabase?: DatabaseSync;
};

const localSchema = `
  CREATE TABLE IF NOT EXISTS booking_requests (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'declined')),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    arrival_location TEXT NOT NULL,
    arrival_time TEXT NOT NULL,
    contact_method TEXT NOT NULL,
    room TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    nights INTEGER NOT NULL CHECK (nights > 0),
    guests INTEGER NOT NULL CHECK (guests > 0),
    price_per_night INTEGER NOT NULL CHECK (price_per_night >= 0),
    estimated_total INTEGER NOT NULL CHECK (estimated_total >= 0),
    breakfast_included INTEGER NOT NULL DEFAULT 1,
    transfer TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    language TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS booking_requests_created_at_idx ON booking_requests (created_at DESC);
  CREATE INDEX IF NOT EXISTS booking_requests_check_in_idx ON booking_requests (check_in);
  CREATE INDEX IF NOT EXISTS booking_requests_room_idx ON booking_requests (room);
  CREATE INDEX IF NOT EXISTS booking_requests_status_idx ON booking_requests (status);
`;

export class BookingStorageError extends Error {
  reason: "not-configured" | "query-failed" | "local-failed";

  constructor(reason: "not-configured" | "query-failed" | "local-failed") {
    super(`booking-storage:${reason}`);
    this.name = "BookingStorageError";
    this.reason = reason;
  }
}

function connectionString() {
  return process.env.DATABASE_URL?.trim() ?? "";
}

function postgresDatabase() {
  const configuredUrl = connectionString();
  if (!configuredUrl) throw new BookingStorageError("not-configured");
  return neon(configuredUrl, {
    fetchOptions: { cache: "no-store", signal: AbortSignal.timeout(8_000) },
  });
}

async function localDatabase() {
  if (process.env.NODE_ENV === "production") throw new BookingStorageError("not-configured");

  const shared = globalThis as LocalDatabaseGlobal;
  if (shared.fridayHotelBookingDatabase) return shared.fridayHotelBookingDatabase;

  try {
    const { DatabaseSync } = await import("node:sqlite");
    const dataDirectory = join(process.cwd(), ".data");
    mkdirSync(dataDirectory, { recursive: true });
    const database = new DatabaseSync(join(dataDirectory, "bookings.sqlite"));
    database.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");
    database.exec(localSchema);
    shared.fridayHotelBookingDatabase = database;
    return database;
  } catch {
    throw new BookingStorageError("local-failed");
  }
}

function calendarValue(value: string | Date) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
}

function mapBooking(row: BookingRow): BookingRecord {
  return {
    id: row.id,
    createdAt: new Date(row.created_at).toISOString(),
    status: row.status,
    name: row.name,
    phone: row.phone,
    email: row.email,
    arrivalLocation: row.arrival_location,
    arrivalTime: row.arrival_time,
    contactMethod: row.contact_method,
    room: row.room,
    checkIn: calendarValue(row.check_in),
    checkOut: calendarValue(row.check_out),
    nights: Number(row.nights),
    guests: Number(row.guests),
    pricePerNight: Number(row.price_per_night),
    estimatedTotal: Number(row.estimated_total),
    breakfastIncluded: Boolean(row.breakfast_included),
    transfer: row.transfer,
    notes: row.notes,
    language: row.language,
  };
}

function localInsert(database: DatabaseSync, id: string, booking: NewBookingRecord) {
  return database.prepare(`
    INSERT INTO booking_requests (
      id, status, name, phone, email, arrival_location, arrival_time,
      contact_method, room, check_in, check_out, nights, guests,
      price_per_night, estimated_total, breakfast_included, transfer, notes, language
    ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    RETURNING *
  `).get(
    id, booking.name, booking.phone, booking.email, booking.arrivalLocation,
    booking.arrivalTime, booking.contactMethod, booking.room, booking.checkIn,
    booking.checkOut, booking.nights, booking.guests, booking.pricePerNight,
    booking.estimatedTotal, booking.breakfastIncluded ? 1 : 0, booking.transfer,
    booking.notes, booking.language,
  ) as unknown as BookingRow | undefined;
}

export function bookingStorageMode() {
  if (connectionString()) return "neon" as const;
  if (process.env.NODE_ENV !== "production") return "sqlite-development" as const;
  return "unconfigured" as const;
}

export function bookingStorageFailureReason(error: unknown) {
  return error instanceof BookingStorageError ? error.reason : "unexpected-error";
}

export async function saveBookingRequest(booking: NewBookingRecord): Promise<BookingRecord> {
  const id = randomUUID();
  try {
    if (!connectionString()) {
      const row = localInsert(await localDatabase(), id, booking);
      if (!row) throw new BookingStorageError("local-failed");
      return mapBooking(row);
    }

    const sql = postgresDatabase();
    const rows = await sql`
      INSERT INTO booking_requests (
        id, status, name, phone, email, arrival_location, arrival_time,
        contact_method, room, check_in, check_out, nights, guests,
        price_per_night, estimated_total, breakfast_included, transfer, notes, language
      ) VALUES (
        ${id}, 'new', ${booking.name}, ${booking.phone}, ${booking.email},
        ${booking.arrivalLocation}, ${booking.arrivalTime}, ${booking.contactMethod},
        ${booking.room}, ${booking.checkIn}, ${booking.checkOut}, ${booking.nights},
        ${booking.guests}, ${booking.pricePerNight}, ${booking.estimatedTotal},
        ${booking.breakfastIncluded}, ${booking.transfer}, ${booking.notes}, ${booking.language}
      )
      RETURNING *
    ` as unknown as BookingRow[];
    if (!rows[0]) throw new BookingStorageError("query-failed");
    return mapBooking(rows[0]);
  } catch (error) {
    if (error instanceof BookingStorageError) throw error;
    throw new BookingStorageError(connectionString() ? "query-failed" : "local-failed");
  }
}

export async function listBookingRequests(): Promise<BookingRecord[]> {
  try {
    if (!connectionString()) {
      const rows = (await localDatabase()).prepare(`
        SELECT * FROM booking_requests ORDER BY created_at DESC LIMIT 500
      `).all() as unknown as BookingRow[];
      return rows.map(mapBooking);
    }

    const sql = postgresDatabase();
    const rows = await sql`
      SELECT *
      FROM booking_requests
      ORDER BY created_at DESC
      LIMIT 500
    ` as unknown as BookingRow[];
    return rows.map(mapBooking);
  } catch (error) {
    if (error instanceof BookingStorageError) throw error;
    throw new BookingStorageError(connectionString() ? "query-failed" : "local-failed");
  }
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<BookingRecord | null> {
  try {
    if (!connectionString()) {
      const row = (await localDatabase()).prepare(`
        UPDATE booking_requests
        SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
        WHERE id = ?
        RETURNING *
      `).get(status, id) as unknown as BookingRow | undefined;
      return row ? mapBooking(row) : null;
    }

    const sql = postgresDatabase();
    const rows = await sql`
      UPDATE booking_requests
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    ` as unknown as BookingRow[];
    return rows[0] ? mapBooking(rows[0]) : null;
  } catch (error) {
    if (error instanceof BookingStorageError) throw error;
    throw new BookingStorageError(connectionString() ? "query-failed" : "local-failed");
  }
}
