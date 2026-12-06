/**
 * Événements du calendrier : formation, envois, étapes du Parcours, expirations de pièces.
 * Aucune entrée/sortie : le contenu est calculé ici, l'envoi à Google se fait dans lib/calendar.ts.
 */
import {
  ALL_WEEKS,
  DATED_SEND_KEYS,
  TCF_DATE,
  TCF_SESSION,
  addDays,
  dayPlan,
  programDays,
  sendKey,
  type DayItem,
} from "./formation";

export interface CalEvent {
  key: string;
  date: string;
  /** Minutes depuis minuit ; null : toute la journée. */
  start: number | null;
  minutes: number;
  title: string;
  description: string;
  /** Dernier jour d'un événement sur plusieurs jours (toute la journée). */
  until?: string;
  /** Alertes du calendrier, en minutes avant le début. */
  reminders?: number[];
}

/** Inscription au TCF : les places partent vite, l'événement est placé à la première heure avec des alertes. */
export const INSCRIPTION_AT = 7 * 60;
const INSCRIPTION_KEY = "t8:e0";
/** La veille à 21 h, puis 15 minutes avant. */
const INSCRIPTION_ALERTS = [INSCRIPTION_AT + 180, 15];

export interface CalStep {
  id: string;
  title: string;
  due: string | null;
  status: string;
  tasks: Array<{ text: string; done: boolean }>;
}

/** Créneaux du programme sans heure fixe : heure de début (les tâches d'un même créneau se suivent). */
export const SLOT_START: Record<string, string> = {
  "Trajet aller": "06:00",
  Trajets: "06:00",
  "Pause déjeuner": "12:30",
  "Après-midi": "16:30",
  "Trajet retour": "17:30",
  Soir: "20:30",
};
/** Les jours passés plus anciens ne sont plus modifiés dans le calendrier. */
export const KEEP_DAYS = 7;

const toMin = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
const check = (done: boolean) => (done ? "✓ " : "");

function formationDay(
  iso: string,
  items: DayItem[],
  done: Set<string>,
  base: string,
): CalEvent[] {
  const cursor = new Map<string, number>();
  return items.map((it) => {
    let start = toMin(it.time);
    const minutes = it.minutes ?? 30;
    if (start === null && SLOT_START[it.time]) {
      start = cursor.get(it.time) ?? toMin(SLOT_START[it.time])!;
      cursor.set(it.time, start + minutes);
    }
    const isDone = done.has(it.key);
    if (iso === TCF_DATE && it.group === "examen")
      return {
        key: `f:${it.key}`,
        date: iso,
        start: null,
        minutes: 0,
        title: `${check(isDone)}TCF Canada · jour de l'examen`,
        description: [it.detail, "Si la convocation donne une autre date, la signaler pour recaler le programme.", `${base}/formation?d=${iso}`].filter(Boolean).join("\n"),
        reminders: isDone ? [] : [7 * 1440, 360],
      };
    if (it.key === INSCRIPTION_KEY)
      return {
        key: `f:${it.key}`,
        date: iso,
        start: INSCRIPTION_AT,
        minutes: 60,
        title: `${check(isDone)}TCF · S'inscrire à la première heure (1er jour des inscriptions)`,
        description: [
          "Les inscriptions ne durent que 2 jours (4 et 5/01) et les places partent vite.",
          "Demander le 15/02 ; sinon une date entre le 12 et le 16/02 (session du 3 au 16/02).",
          "Pièce d'identité et paiement prêts. Vérifier l'heure d'ouverture du centre et avancer l'alerte si besoin.",
          `${base}/formation?d=${iso}`,
        ].join("\n"),
        reminders: isDone ? [] : INSCRIPTION_ALERTS,
      };
    return {
      key: `f:${it.key}`,
      date: iso,
      start,
      minutes,
      title: `${check(isDone)}${it.lang ? `${it.lang.toUpperCase()} · ` : ""}${it.label}`,
      description: [it.detail, `${base}/formation?d=${iso}`]
        .filter(Boolean)
        .join("\n"),
    };
  });
}

export function buildEvents(input: {
  today: string;
  done: Set<string>;
  steps: CalStep[];
  docs: Array<{ id: string; name: string; expires: string | null }>;
  base: string;
}): CalEvent[] {
  const { today, done, base } = input;
  const from = addDays(today, -KEEP_DAYS);
  const out: CalEvent[] = [];
  const allDay = (
    key: string,
    date: string,
    title: string,
    description: string,
  ) => out.push({ key, date, start: null, minutes: 0, title, description });

  for (const d of programDays()) {
    if (d < from) continue;
    const plan = dayPlan(d);
    if (plan) out.push(...formationDay(d, plan.items, done, base));
  }
  // Session du TCF : 2e jour d'inscription (si le 1er a échoué), fenêtre d'examen, jour de l'examen.
  const [ins1, ins2] = TCF_SESSION.inscription;
  if (ins2 >= from) {
    const inscrit = done.has(INSCRIPTION_KEY);
    out.push({
      key: "f:tcf-inscription-2",
      date: ins2,
      start: INSCRIPTION_AT,
      minutes: 60,
      title: inscrit ? "✓ TCF · Inscription faite le " + ins1.slice(8, 10) + "/01" : "TCF · Dernier jour d'inscription : s'inscrire à la première heure",
      description: ["À faire seulement si l'inscription n'a pas abouti la veille.", `${base}/formation?d=${ins1}`].join("\n"),
      reminders: inscrit ? [] : INSCRIPTION_ALERTS,
    });
  }
  if (TCF_SESSION.to >= from)
    out.push({
      key: "f:tcf-session",
      date: TCF_SESSION.from,
      until: TCF_SESSION.to,
      start: null,
      minutes: 0,
      title: "TCF Canada · session d'examens (3 au 16/02)",
      description: `Date demandée : le ${TCF_DATE.slice(8, 10)}/02. Noter ici la date de la convocation.\n${base}/formation`,
    });

  // Envois de la semaine sans date propre : au dernier jour de la semaine.
  for (const w of ALL_WEEKS) {
    if (w.to < from) continue;
    w.sends.forEach((s, i) => {
      const k = sendKey(w, i);
      if (DATED_SEND_KEYS.has(k)) return;
      allDay(
        `f:${k}`,
        w.to,
        `${check(done.has(k))}À envoyer cette semaine : ${s.label}`,
        [s.subject, `${base}/formation?d=${w.to}`].filter(Boolean).join("\n"),
      );
    });
  }
  for (const s of input.steps) {
    if (!s.due || s.due < from || s.status === "Si nécessaire") continue;
    allDay(
      `s:${s.id}`,
      s.due,
      `${check(s.status === "Fait")}Échéance : ${s.title}`,
      [
        ...s.tasks.map((t) => `${t.done ? "☑" : "☐"} ${t.text}`),
        `${base}/parcours`,
      ].join("\n"),
    );
  }
  for (const d of input.docs) {
    if (!d.expires || !/^\d{4}-\d{2}-\d{2}$/.test(d.expires)) continue;
    if (d.expires < from) continue;
    allDay(
      `d:${d.id}`,
      d.expires,
      `Expire : ${d.name}`,
      `${base}/documents`,
    );
  }
  return out;
}

/** Corps d'un événement pour l'API Google Calendar. */
export function googleBody(e: CalEvent) {
  const at = (min: number) => {
    const day = addDays(e.date, Math.floor(min / 1440));
    const m = min % 1440;
    return `${day}T${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}:00`;
  };
  const tz = "Africa/Abidjan";
  return {
    status: "confirmed",
    summary: e.title.slice(0, 250),
    description: e.description,
    start:
      e.start === null
        ? { date: e.date }
        : { dateTime: at(e.start), timeZone: tz },
    end:
      e.start === null
        ? { date: addDays(e.date, 1) }
        : { dateTime: at(e.start + e.minutes), timeZone: tz },
    ...(e.until && e.start === null ? { end: { date: addDays(e.until, 1) } } : {}),
    transparency: e.start === null ? "transparent" : "opaque",
    // Les rappels viennent de l'application, sauf les alertes des dates clés (inscription, examen).
    reminders: e.reminders?.length
      ? { useDefault: false, overrides: e.reminders.map((minutes) => ({ method: "popup", minutes })) }
      : { useDefault: false },
  };
}

/**
 * Différences avec ce qui a déjà été envoyé (clé → « date|empreinte »). Un événement passé depuis plus
 * d'une semaine est simplement oublié : il reste dans le calendrier comme trace.
 */
export function diffEvents(
  events: CalEvent[],
  sent: Record<string, string>,
  today: string,
  hash: (e: CalEvent) => string,
): { save: CalEvent[]; remove: string[]; forget: string[] } {
  const from = addDays(today, -KEEP_DAYS);
  const keys = new Set(events.map((e) => e.key));
  const gone = Object.keys(sent).filter((k) => !keys.has(k));
  const old = (k: string) => sent[k].slice(0, 10) < from;
  return {
    save: events
      .filter((e) => sent[e.key] !== `${e.date}|${hash(e)}`)
      .sort((a, b) => {
        // Le plus proche d'abord : une première synchronisation interrompue sert déjà.
        const pa = a.date < today ? 1 : 0;
        const pb = b.date < today ? 1 : 0;
        return pa - pb || a.date.localeCompare(b.date);
      }),
    remove: gone.filter((k) => !old(k)),
    forget: gone.filter(old),
  };
}
