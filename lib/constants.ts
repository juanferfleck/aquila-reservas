export const MAX_PER_SLOT = 3;

const MORNING_SLOT_MWF = { id: "07:00", label: "07:00" }; // lunes, miércoles, viernes
const MORNING_SLOT_TTS = { id: "08:00", label: "08:00" }; // martes, jueves, sábado
const MORNING_SLOT_LATE = { id: "10:30", label: "10:30" }; // lunes, martes, jueves
const AFTERNOON_SLOTS = [
  { id: "18:00", label: "18:00" },
  { id: "19:00", label: "19:00" },
];

export const ALL_SLOTS = [MORNING_SLOT_MWF, MORNING_SLOT_TTS, MORNING_SLOT_LATE, ...AFTERNOON_SLOTS];

// Turnos que se reservan con al menos 12hs de anticipación: solo el de las 7:00.
// (Desde 1/12/2026 el de las 8:00 y el de las 10:30 ya no tienen bloqueo previo.)
export const ADVANCE_NOTICE_SLOT_IDS = [MORNING_SLOT_MWF.id];

// Fechas (AAAA-MM-DD) en que solo hay clases a la mañana, sin los turnos de las 18:00 y 19:00.
// Diciembre 2026: jueves 24 y jueves 31 (dicho por JuanFer el 1/12/2026).
export const MORNING_ONLY_DATES = ["2026-12-24", "2026-12-31"];

// Turnos que NO se ofrecen para la clase de prueba en ciertos días de la semana
// (0 domingo … 6 sábado) porque ese horario ya está saturado de alumnos.
// Martes y jueves a las 19:00: pedido de JuanFer el 17/12/2026.
// El turno sigue en ALL_SLOTS, así las reservas que ya existen se siguen mostrando bien.
const TRIAL_CLOSED_SLOTS_BY_WEEKDAY: Record<number, string[]> = {
  2: ["19:00"],
  4: ["19:00"],
};

function slotsForWeekday(day: number) {
  if (day === 1) return [MORNING_SLOT_MWF, MORNING_SLOT_LATE, ...AFTERNOON_SLOTS];
  if (day === 3 || day === 5) return [MORNING_SLOT_MWF, ...AFTERNOON_SLOTS];
  if (day === 2 || day === 4) return [MORNING_SLOT_TTS, MORNING_SLOT_LATE, ...AFTERNOON_SLOTS];
  if (day === 6)              return [MORNING_SLOT_TTS];
  return [];
}

// day: valor de date-fns getDay() → 0 domingo … 6 sábado
// dateStr (AAAA-MM-DD, opcional): si es una fecha de MORNING_ONLY_DATES se quitan los turnos de la tarde
export function getSlotsForDay(day: number, dateStr?: string) {
  const closed = TRIAL_CLOSED_SLOTS_BY_WEEKDAY[day] ?? [];
  const slots = slotsForWeekday(day).filter((s) => !closed.includes(s.id));
  if (dateStr && MORNING_ONLY_DATES.includes(dateStr)) {
    return slots.filter((s) => !AFTERNOON_SLOTS.some((a) => a.id === s.id));
  }
  return slots;
}

export const WHATSAPP_NUMBER = "543764114013";
export const CONTACT_EMAIL   = "aquilaevolucion@gmail.com";
