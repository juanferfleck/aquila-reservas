-- ─────────────────────────────────────────────────────────────────────────────
-- Cierra el acceso de la clave pública (anon) a las tablas de la app.
--
-- Por qué: `reservations` guarda nombre, email y WhatsApp de personas, y la política
-- "Leer disponibilidad" (USING true) dejaba que cualquiera con la clave pública las leyera todas.
-- Desde ahora TODA la app accede desde el servidor con la service role (lib/supabase.ts), que
-- bypasea RLS, así que la clave pública no necesita ningún permiso.
--
-- ORDEN (importante): aplicar DESPUÉS de desplegar el código que ya no usa la clave pública.
-- Si se aplica antes, la web de reservas deja de funcionar.
--
-- Es idempotente: se puede correr más de una vez.
-- ─────────────────────────────────────────────────────────────────────────────

DROP POLICY IF EXISTS "Insertar reservas"    ON public.reservations;
DROP POLICY IF EXISTS "Leer disponibilidad"  ON public.reservations;
DROP POLICY IF EXISTS "Leer días bloqueados" ON public.blocked_dates;

-- Lo que garantiza el cierre: sin privilegios de tabla, ninguna política (incluso una creada a
-- mano desde el panel) le sirve a anon ni a authenticated. service_role no se ve afectado.
REVOKE ALL ON public.reservations  FROM anon, authenticated;
REVOKE ALL ON public.blocked_dates FROM anon, authenticated;

ALTER TABLE public.reservations  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;

-- Verificación: no debería quedar ninguna política para anon / authenticated.
SELECT tablename, policyname, roles
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('reservations', 'blocked_dates');
