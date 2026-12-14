import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _adminClient: SupabaseClient | null = null;

// ÚNICO cliente de Supabase de la app. Usa la service role (bypasea RLS), así que SOLO debe
// usarse en rutas del servidor (app/api/**). La clave pública (anon) ya no se usa: la base no le
// da ningún permiso sobre reservations ni blocked_dates (ver supabase-close-anon-access.sql),
// porque reservations guarda nombre, email y WhatsApp de personas.
// Cada ruta es responsable de devolver únicamente los campos que necesita.
export function getSupabaseAdmin(): SupabaseClient {
  if (!_adminClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error("Faltan variables de entorno de Supabase Admin");
    _adminClient = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return _adminClient;
}

export type Reservation = {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  date: string;
  time_slot: string;
  created_at: string;
  status: "confirmed" | "cancelled" | "attended" | "no_show";
  no_show_count?: number; // solo lo ve el admin
  // Solo para status "attended" y solo lo ve el admin: null = sin definir
  enrollment?: "enrolled" | "not_returned" | null;
  confirmation_sent?: boolean;
  reminder_24h_sent?: boolean;
  reminder_1h_sent?: boolean;
};

export type BlockedDate = {
  id: string;
  date: string;
  reason: string | null;
  created_at: string;
};
