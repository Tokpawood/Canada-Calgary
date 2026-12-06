/**
 * Deux programmes à la suite :
 *  - TCF Canada du 16 novembre 2026 au 15 février 2027 (session : inscriptions les 4 et 5 janvier, examens du 3 au
 *    16 février ; date demandée : le 15/02) ;
 *  - IELTS General Training du 16 février au 27 mars 2027 (examen le 27/03).
 * Données des programmes et calcul du plan de chaque journée. Aucune entrée/sortie : tout est testable.
 */

export type Lang = "tcf" | "ielts";

/** Événement navigateur : nombre d'actions du jour restant à cocher (pastille de la barre latérale). */
export const FORMATION_TODAY_EVENT = "formation:today";

export const PROGRAM_START = "2026-11-16";
export const PROGRAM_END = "2027-03-27";
/** Date demandée à l'inscription, dans la session du 3 au 16 février 2027. */
export const TCF_DATE = "2027-02-15";
/** Fenêtre d'examen de la session et jours d'inscription. */
export const TCF_SESSION = { inscription: ["2027-01-04", "2027-01-05"], from: "2027-02-03", to: "2027-02-16" } as const;
export const IELTS_DATE = "2027-03-27";
/** Dernier jour où l'on apprend du nouveau avant le TCF Canada (ensuite : repos actif). */
export const TCF_LAST_NEW = "2027-02-12";

import { KIT_SEANCE, kitPlanFor, kitTemplate } from "./kitT1";

/**
 * Objectif unique de toute la préparation TCF Canada : cours, exercices du jour, tests, carnet et aide-mémoire
 * visent la même cible. NCLC 10 donne le maximum de points de langue à Entrée express ; l'entraînement vise C2
 * pour garder une marge le jour de l'examen.
 */
export const TCF_GOAL = {
  exam: { label: "NCLC 10", comprehension: 549, expression: 16 },
  training: { label: "C2", comprehension: 600, expression: 16 },
} as const;

export type TcfEpreuve = "co" | "ce" | "ee" | "eo";
/** Épreuves du test TCF Canada de chaque jour, du lundi (1) au dimanche (7). Samedi et dimanche dépendent du programme. */
export const TCF_ROTATION: Record<number, TcfEpreuve[]> = { 1: ["co"], 2: ["ce"], 3: ["ee"], 4: ["eo", "co"], 5: ["ce", "co", "ee"], 6: [], 7: [] };
/**
 * À partir du 7 décembre, chaque semaine travaille une seule activité (5 séances à placer librement dans la
 * semaine, puis un examen de niveau C2 sur cette activité le samedi). Boucle : EE 1, 2, 3, EO 1, 2, 3, CO, CE.
 */
export type Cible = "ee1" | "ee2" | "ee3" | "eo1" | "eo2" | "eo3" | "co" | "ce";
export const CIBLE: Record<Cible, { label: string; epreuve: TcfEpreuve; task?: 1 | 2 | 3; topic: string; time: string; group: SlotGroup; samedi: number }> = {
  ee1: { label: "Expression écrite, tâche 1", epreuve: "ee", task: 1, topic: "tcf-ee12", time: "05:15", group: "matin", samedi: 30 },
  ee2: { label: "Expression écrite, tâche 2", epreuve: "ee", task: 2, topic: "tcf-ee12", time: "05:15", group: "matin", samedi: 40 },
  ee3: { label: "Expression écrite, tâche 3", epreuve: "ee", task: 3, topic: "tcf-ee3", time: "05:15", group: "matin", samedi: 45 },
  eo1: { label: "Expression orale, tâche 1", epreuve: "eo", task: 1, topic: "tcf-eo1", time: "20:30", group: "soir", samedi: 20 },
  eo2: { label: "Expression orale, tâche 2", epreuve: "eo", task: 2, topic: "tcf-eo2", time: "20:30", group: "soir", samedi: 30 },
  eo3: { label: "Expression orale, tâche 3", epreuve: "eo", task: 3, topic: "tcf-eo3", time: "20:30", group: "soir", samedi: 30 },
  co: { label: "Compréhension orale", epreuve: "co", topic: "tcf-co", time: "Trajet aller", group: "trajet", samedi: 45 },
  ce: { label: "Compréhension écrite", epreuve: "ce", topic: "tcf-ce", time: "Pause déjeuner", group: "midi", samedi: 70 },
};
/** Premier jour du programme par activité. */
export const FOCUS_FROM = "2026-12-07";

/** Créneau du jour où se fait chaque épreuve du test. */
const TEST_SLOT: Record<TcfEpreuve, string> = { co: "t1", ce: "midi", ee: "am", eo: "pm" };

export interface Phase {
  prog: Lang;
  n: number;
  name: string;
  from: string;
  to: string;
  goal: string;
  change?: string;
}

export interface Send {
  label: string;
  subject?: string;
}

export interface Week {
  prog: Lang;
  n: number;
  from: string;
  to: string;
  theme: string;
  /** TCF : grammaire de la semaine. */
  grammar?: string;
  /** Épreuve à renforcer (TCF) ou détail par épreuve (IELTS). */
  focus: Array<{ label: string; value: string }>;
  goal: string;
  sends: Send[];
  /** Samedi : examen blanc complet ou entraînement. */
  saturday: { label: string; mock: boolean } | null;
  note?: string;
  /** Activité unique de la semaine (programme par activité). */
  cible?: Cible;
  /** Nombre de séances de la semaine (5, ou 3 en semaine allégée). */
  seances?: number;
}

export interface Program {
  id: Lang;
  name: string;
  from: string;
  to: string;
  exam: string;
  target: string;
  phases: Phase[];
  weeks: Week[];
}

const PACK = "Sujets du pack";
const IELTS_SAT_TRAINING = "Un Listening et un Reading complets";

const focusWeek = (n: number, from: string, to: string, theme: string, grammar: string, cible: Cible, goal: string, sends: Send[], note?: string, seances = 5): Week => ({
  prog: "tcf", n, from, to, theme, grammar, cible, seances, goal, sends, note,
  focus: [{ label: "Activité de la semaine", value: CIBLE[cible].label }],
  saturday: { label: `Examen TCF niveau C2 : ${CIBLE[cible].label.toLowerCase()}`, mock: false },
});

const tcfWeek = (n: number, from: string, to: string, theme: string, grammar: string, focus: string, goal: string, sends: Send[], saturday: Week["saturday"], note?: string): Week => ({
  prog: "tcf", n, from, to, theme, grammar, focus: [{ label: "Épreuve à renforcer", value: focus }], goal, sends, saturday, note,
});

export const TCF: Program = {
  id: "tcf",
  name: "TCF Canada",
  from: "2026-11-16",
  to: TCF_DATE,
  exam: TCF_DATE,
  target: "NCLC 10 : 549 en compréhension, 16/20 en expression (entraînement : 600 et 18/20)",
  phases: [
    { prog: "tcf", n: 1, name: "Fondations", from: "2026-11-16", to: "2026-12-13", goal: "Diagnostic, structure des tâches, premières banques de phrases", change: "Ressources gratuites ; examens blancs les 28/11 et 05/12 ; dès le 07/12, une activité par semaine" },
    { prog: "tcf", n: 2, name: "Intensif", from: "2026-12-14", to: "2027-01-24", goal: "16/20 en expression, 549 en compréhension", change: "Une activité par semaine (EE 1, 2, 3, EO 1, 2, 3, CO, CE), examen C2 de l'activité le samedi ; achat du pack Gold le 04/01" },
    { prog: "tcf", n: 3, name: "Simulation", from: "2027-01-25", to: "2027-02-15", goal: "18/20 en expression, 600 en compréhension", change: "Fin de la boucle, puis 2e tour ; rien de nouveau après le 12/02" },
  ],
  weeks: [
    tcfWeek(1, "2026-11-16", "2026-11-22", "Travail et emploi", "Subjonctif après la volonté et le sentiment", "Diagnostic des quatre épreuves", "Diagnostic écrit et oral",
      [{ label: "EE tâche 3", subject: "Télétravail" }, { label: "EO tâche 1", subject: "Votre présentation (parcours, métier, projets)" }, { label: "Scores du diagnostic", subject: "Exemples officiels" }],
      { label: "Diagnostic des 4 épreuves (exemples officiels)", mock: true }),
    tcfWeek(2, "2026-11-23", "2026-11-29", "Technologie et numérique", "Subjonctif après « bien que », « pour que », « à moins que »", "EE tâche 3 : structure", "Identifier la compétence la plus faible",
      [{ label: "EE tâche 1", subject: "Inviter un ami" }, { label: "EE tâche 2", subject: "Une expérience marquante" }, { label: "EE tâche 3", subject: "Semaine de 4 jours" }, { label: "EO tâche 3", subject: "« Les réseaux sociaux rendent-ils les jeunes plus isolés ? »" }],
      { label: "Examen blanc n° 1 complet", mock: true }),
    tcfWeek(3, "2026-11-30", "2026-12-06", "Environnement et climat", "Connecteurs d'opposition et de concession", "EO tâche 3 : structure", "Maîtriser la structure de la tâche 3",
      [{ label: "EE tâche 3 (1/2)", subject: "Faut-il taxer davantage les produits sucrés ?" }, { label: "EE tâche 3 (2/2)", subject: "Sujet au choix" }, { label: "EO tâche 2", subject: "10 questions pour se renseigner sur un appartement" }, { label: "EO tâche 3", subject: "« Le diplôme est-il encore la clé de l'emploi ? »" }, { label: "Scores CO et CE" }],
      { label: "Examen blanc n° 2 complet", mock: true }),
    focusWeek(4, "2026-12-07", "2026-12-13", "Santé et alimentation", "Pronoms relatifs composés (dont, lequel, auquel)", "ee1", "Message de 60 à 120 mots sans faute, registre adapté au destinataire",
      [{ label: "Copie de l'examen C2 du samedi", subject: "Expression écrite, tâche 1" }]),
    focusWeek(5, "2026-12-14", "2026-12-20", "Éducation et formation", "Hypothèse : si + imparfait ou plus-que-parfait, conditionnel passé", "ee2", "Récit ou article de 120 à 150 mots, temps du passé sans faute",
      [{ label: "Copie de l'examen C2 du samedi", subject: "Expression écrite, tâche 2" }]),
    focusWeek(6, "2026-12-21", "2026-12-27", "Famille et société", "Accords du participe passé", "ee3", "Synthèse neutre et opinion argumentée en 27 minutes",
      [{ label: "Copie de l'examen C2 du samedi", subject: "Expression écrite, tâche 3" }], "Semaine allégée (cérémonie et fêtes) : 3 séances suffisent.", 3),
    focusWeek(7, "2026-12-28", "2027-01-03", "Ville, transports, logement", "Nominalisation et voix passive", "eo1", "Parler 2 minutes de soi avec aisance, sans réciter",
      [{ label: "Enregistrement de l'examen C2 du samedi", subject: "Expression orale, tâche 1" }]),
    focusWeek(8, "2027-01-04", "2027-01-10", "Consommation et économie", "Gérondif et participe présent", "eo2", "Dix à douze questions variées, sans silence",
      [{ label: "Inscription au TCF Canada (le 04/01, sinon le 05/01)", subject: "Session du 3 au 16/02 : demander le 15/02" }, { label: "Enregistrement de l'examen C2 du samedi", subject: "Expression orale, tâche 2" }, { label: "Achat du pack Gold (49,99 $ US)", subject: "formation-tcfcanada.com · séries pour les semaines de compréhension" }]),
    focusWeek(9, "2027-01-11", "2027-01-17", "Immigration et diversité", "Discours rapporté et concordance des temps", "eo3", "4 min 30 argumentées, avec concession et exemples",
      [{ label: "Enregistrement de l'examen C2 du samedi", subject: "Expression orale, tâche 3" }]),
    focusWeek(10, "2027-01-18", "2027-01-24", "Médias et information", "Mise en relief, négations complexes", "co", "549 ou plus en compréhension orale, en visant 600",
      [{ label: "Score de l'examen C2 du samedi", subject: "Compréhension orale" }]),
    focusWeek(11, "2027-01-25", "2027-01-31", "Culture, loisirs, tourisme", "Révision des registres (formel, courant, familier)", "ce", "549 ou plus en compréhension écrite, en visant 600",
      [{ label: "Score de l'examen C2 du samedi", subject: "Compréhension écrite" }, { label: "Cinq pièges de lecture notés dans le carnet" }, { label: "Réserver l'IELTS du 27/03", subject: "British Council ou IDP ; sinon la date la plus proche entre le 20/03 et le 10/04" }]),
    focusWeek(12, "2027-02-01", "2027-02-07", "Sport et bien-être", "Révision générale et erreurs fréquentes", "ee1", "Tâche 1 sans faute, en 10 minutes",
      [{ label: "Copie de l'examen C2 du samedi", subject: "Expression écrite, tâche 1" }], "Début du 2e tour de la boucle : on reprend par l'expression écrite."),
    tcfWeek(13, "2027-02-08", "2027-02-14", "Révision de tous les thèmes", "Carnet d'erreurs uniquement", "Repos actif, rien de nouveau après le 12/02", "Arriver reposé le 15/02",
      [{ label: "Une EE tâche 3 le mardi", subject: PACK }, { label: "Relecture du carnet d'erreurs" }],
      null, "Rien de nouveau après le 12/02 ; le week-end des 13 et 14/02 est un repos."),
  ],
};

const ieltsWeek = (n: number, from: string, to: string, theme: string, writing: string, rl: string, speaking: string, goal: string, sends: Send[], saturday: Week["saturday"], note?: string): Week => ({
  prog: "ielts", n, from, to, theme,
  focus: [{ label: "Writing", value: writing }, { label: "Reading et Listening", value: rl }, { label: "Speaking", value: speaking }],
  goal, sends, saturday, note,
});

export const IELTS: Program = {
  id: "ielts",
  name: "IELTS General Training",
  from: "2027-02-16",
  to: IELTS_DATE,
  exam: IELTS_DATE,
  target: "CLB 9 : Listening 8,0 ; Reading 7,0 ; Writing 7,0 ; Speaking 7,0",
  phases: [
    { prog: "ielts", n: 1, name: "Diagnostic et méthode", from: "2027-02-16", to: "2027-02-28", goal: "Connaître le format, mesurer le niveau de départ, maîtriser les lettres de la Task 1" },
    { prog: "ielts", n: 2, name: "Intensif", from: "2027-03-01", to: "2027-03-21", goal: "Task 2 à 7,0, Reading à 7,0 ; deux examens blancs complets" },
    { prog: "ielts", n: 3, name: "Finition", from: "2027-03-22", to: IELTS_DATE, goal: "Révision légère, gestion du stress ; rien de nouveau après le 25/03" },
  ],
  weeks: [
    ieltsWeek(1, "2027-02-16", "2027-02-21", "Travail et carrière", "Diagnostic ; les 3 types de lettres", "Diagnostic complet ; Listening parts 1 et 2", "Diagnostic ; Part 1", "Niveau de départ",
      [{ label: "Lettre de la Task 1", subject: "Lettre à M. Kouassi" }, { label: "Task 2 de diagnostic", subject: "« Some people think remote work will replace offices. Do you agree? »" }, { label: "Transcription d'une Part 2", subject: "« Describe a skill you learned recently »" }, { label: "Scores du diagnostic" }],
      { label: "Diagnostic : Listening et Reading complets", mock: false }),
    ieltsWeek(2, "2027-02-22", "2027-02-28", "Technologie et médias", "Task 1 : lettres formelle, semi-formelle et amicale", "Reading sections 1 et 2", "Part 2 : méthode des 2 minutes", "7,0 en Task 1",
      [{ label: "Lettre formelle (Task 1)", subject: "Une plainte à un hôtel" }, { label: "Lettre semi-formelle (Task 1)", subject: "Une demande à un collègue" }, { label: "Lettre amicale (Task 1)", subject: "Une invitation à un ami" }, { label: "Une Part 2", subject: "« Describe a person who helped you »" }],
      { label: IELTS_SAT_TRAINING, mock: false }),
    ieltsWeek(3, "2027-03-01", "2027-03-07", "Environnement", "Task 2 : essai d'opinion", "Listening parts 3 et 4 ; examen blanc n° 1 le 6/03", "Part 2 et Part 3", "6,5 à 7,0 en Task 2",
      [{ label: "Task 2 (1/2)", subject: "« Should governments tax plastic packaging? »" }, { label: "Task 2 (2/2)", subject: "Sujet au choix" }, { label: "Examen blanc n° 1 : scores", subject: "Sujets de l'examen blanc" }],
      { label: "Examen blanc n° 1 complet", mock: true }),
    ieltsWeek(4, "2027-03-08", "2027-03-14", "Santé et éducation", "Task 2 : essais discussion, problème-solution et à double question", "Reading section 3 ; True / False / Not Given", "Part 3 : développer et justifier", "7,0 en Task 2",
      [{ label: "Task 2 (1/2)", subject: "« Why do young people leave rural areas, and how can it be stopped? »" }, { label: "Task 2 (2/2)", subject: "« Discuss both views: university or vocational training? »" }, { label: "Une Part 3" }],
      { label: IELTS_SAT_TRAINING, mock: false }),
    ieltsWeek(5, "2027-03-15", "2027-03-21", "Villes, transports, société", "Tasks 1 et 2 en 60 min d'affilée", "Examen blanc n° 2 le 20/03", "Les 3 parts en conditions réelles", "CLB 9 atteint en simulation",
      [{ label: "Examen blanc n° 2 complet : scores", subject: "Sujets de l'examen blanc" }, { label: "Speaking : les 3 parts", subject: "Sujets de l'examen blanc" }],
      { label: "Examen blanc n° 2 complet", mock: true }),
    ieltsWeek(6, "2027-03-22", IELTS_DATE, "Révision de tous les thèmes", "Une Task 2 le mardi, puis relecture", "Un Listening léger le mercredi", "Une simulation complète le mardi", "Arriver reposé le 27/03",
      [{ label: "Une Task 2 le mardi", subject: "Sujet au choix" }],
      null, "Rien de nouveau après le 25/03. Examen le samedi 27/03."),
  ],
};

export const PROGRAMS: Program[] = [TCF, IELTS];
export const ALL_WEEKS: Week[] = [...TCF.weeks, ...IELTS.weeks];
export const ALL_PHASES: Phase[] = [...TCF.phases, ...IELTS.phases];

/** Clé d'un envoi : « t5:e0 » (TCF, semaine 5, 1er envoi), « i3:e1 » (IELTS). */
export const sendKey = (w: Pick<Week, "prog" | "n">, i: number) => `${w.prog === "tcf" ? "t" : "i"}${w.n}:e${i}`;

/** Envois rattachés à un jour précis : cocher dans la journée ou dans la semaine revient au même. */
const DATED_SENDS: Record<string, string> = {
  "2027-01-04": "t8:e0", // inscription au TCF, dès l'ouverture (inscriptions les 4 et 5/01)
  "2027-01-05": "t8:e2", // achat du pack Gold
  "2027-01-25": "t11:e2", // réservation de l'IELTS
  "2027-02-09": "t13:e0", // EE tâche 3 le mardi
  "2027-03-23": "i6:e0", // Task 2 le mardi
};
/** Envois placés un jour précis (les autres valent pour toute la semaine). */
export const DATED_SEND_KEYS: ReadonlySet<string> = new Set(Object.values(DATED_SENDS));

// ---------------------------------------------------------------- dates

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** 1 = lundi … 7 = dimanche. */
export function weekday(iso: string): number {
  const d = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return d === 0 ? 7 : d;
}

export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86_400_000);
}

export const inProgram = (iso: string) => iso >= PROGRAM_START && iso <= PROGRAM_END;
export const clampToProgram = (iso: string) => (iso < PROGRAM_START ? PROGRAM_START : iso > PROGRAM_END ? PROGRAM_END : iso);

export function programOf(iso: string): Program | null {
  return PROGRAMS.find((p) => iso >= p.from && iso <= p.to) ?? null;
}

export function weekOf(iso: string): Week | null {
  return ALL_WEEKS.find((w) => iso >= w.from && iso <= w.to) ?? null;
}

export function phaseOf(iso: string): Phase | null {
  return ALL_PHASES.find((p) => iso >= p.from && iso <= p.to) ?? null;
}

export function programDays(): string[] {
  const out: string[] = [];
  for (let d = PROGRAM_START; d <= PROGRAM_END; d = addDays(d, 1)) out.push(d);
  return out;
}

// ---------------------------------------------------------------- plan du jour

export type SlotGroup = "matin" | "trajet" | "midi" | "soir" | "weekend" | "jalon" | "examen";

export interface DayItem {
  key: string;
  time: string;
  minutes: number | null;
  label: string;
  detail?: string;
  lang: Lang | null;
  group: SlotGroup;
  /** Sujet du guide affiché dans le tiroir de la tâche (méthode, ressources). */
  topic: string;
  /** Outil de l'application qui sert à faire cette tâche (bouton dans le plan du jour). */
  tool?: "tcf" | "exercices";
  /** Épreuve du test TCF Canada faite dans ce créneau. */
  epreuve?: TcfEpreuve;
  /** Facultatif : ne compte ni dans la progression ni dans le retard. */
  optional?: boolean;
  /** Séance n de l'activité de la semaine : peut se faire n'importe quel jour de la semaine. */
  seance?: number;
}

export interface DayPlan {
  date: string;
  program: Program;
  week: Week | null;
  phase: Phase | null;
  kind: "semaine" | "samedi" | "dimanche" | "examen" | "repos";
  title: string;
  items: DayItem[];
  tip?: string;
}

const DAY_NAMES = ["", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
export const dayName = (iso: string) => DAY_NAMES[weekday(iso)];

type Slot = Omit<DayItem, "key"> & { id: string };

/** Déroulé des séances de la semaine : méthode, tests de l'application, sujets chronométrés. */
const SEANCES = {
  tache: [
    "Méthode : lire la méthodologie et les phrases de départ, puis traiter le sujet sans chronomètre",
    "Test TCF Canada de l'application sur cette tâche, corrigé par Claude (onglet TCF Canada)",
    "Nouveau sujet chronométré, puis réécriture complète en corrigeant chaque erreur",
    "Test TCF Canada de l'application, en visant C2 : registre soutenu, connecteurs variés, aucune faute",
    "Dernier sujet chronométré sans aide, puis relecture du carnet d'erreurs",
  ],
  compr: [
    "Méthode : stratégies de l'épreuve, puis une série sans chronomètre en justifiant chaque réponse",
    "Test TCF Canada de l'application, corrigé (onglet TCF Canada)",
    "Série chronométrée, puis analyse de chaque erreur dans le carnet",
    "Test TCF Canada de l'application, en visant les questions C1-C2",
    "Série chronométrée de niveau C1-C2, puis relecture du carnet",
  ],
};
/** Séances faites avec le test de l'application (les autres ont un sujet de la banque ou une série). */
export const isTestSeance = (n: number) => n === 2 || n === 4;

/** Tour de la boucle pour cette activité : 0 au premier passage, 1 au second. */
export const tourOf = (w: Week) => TCF.weeks.filter((x) => x.cible === w.cible && x.n < w.n).length;

/** Révision de chaque jour : la série d'exercices préparée par Claude, puis le carnet. */
const revision = (time: string): Slot => ({
  id: "rev", time, minutes: 20, group: time === "21:00" ? "soir" : "weekend", lang: "tcf", topic: "carnet", tool: "exercices",
  label: "Révision : exercices du jour, puis carnet d'erreurs",
  detail: "10 exercices préparés par Claude à partir du carnet, de l'aide-mémoire, du cours et des tests",
});

const GROUP_ORDER: SlotGroup[] = ["jalon", "matin", "trajet", "midi", "soir", "weekend", "examen"];

function focusWeekday(iso: string, w: Week, cible: Cible): Slot[] {
  const c = CIBLE[cible];
  const n = w.seances ?? 5;
  const s = weekday(iso);
  const slots: Slot[] = [];
  if (s <= n && cible === "ee1") {
    // Tâche 1 : le kit C2 donne un template et un sujet par séance (1er tour amical, 2e tour formel).
    const p = kitPlanFor(tourOf(w), s);
    const t = kitTemplate(p.template);
    slots.push({
      id: "focus", time: c.time, minutes: 30, group: c.group, lang: "tcf", topic: c.topic, seance: s,
      label: `Séance ${s}/${n} · ${c.label} : ${p.label.toLowerCase()}`,
      detail: `Kit C2${t ? `, template n° ${t.n} « ${t.titre} »` : ""} · ${KIT_SEANCE}`,
    });
  } else if (s <= n) {
    const test = isTestSeance(s);
    const res = c.task || test ? "" : iso >= "2027-01-04" ? " · séries du pack Gold" : " · TV5Monde ou RFI";
    slots.push({
      id: "focus", time: c.time, minutes: 45, group: c.group, lang: "tcf", topic: c.topic, seance: s,
      label: `Séance ${s}/${n} · ${c.label}`, detail: SEANCES[c.task ? "tache" : "compr"][s - 1] + res,
      ...(test ? { tool: "tcf" as const, epreuve: c.epreuve } : {}),
    });
  }
  slots.push(
    { id: "t2", time: "Trajets", minutes: 30, group: "trajet", lang: "tcf", topic: "fr-podcast", label: "Podcast français de niveau C1-C2", optional: true },
    { id: "en", time: "Trajet retour", minutes: 15, group: "trajet", lang: "ielts", topic: "en-maintien", label: "Maintien de l'anglais", detail: "BBC 6 Minute English ou BBC Global News Podcast", optional: true },
    revision("21:00"),
  );
  return slots.sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group));
}

function tcfWeekday(iso: string, w: Week): Slot[] {
  if (w.cible) return focusWeekday(iso, w, w.cible);
  const slots = tcfWeekdayBase(iso, w);
  if (iso > TCF_LAST_NEW) return slots;
  const d = weekday(iso);
  for (const e of TCF_ROTATION[d] ?? []) {
    const slot = slots.find((x) => x.id === TEST_SLOT[e]);
    if (slot) Object.assign(slot, { tool: "tcf", epreuve: e, detail: `Test TCF Canada du jour, en conditions réelles (onglet TCF Canada)${slot.detail ? ` · ${slot.detail}` : ""}` });
  }
  const fin = slots.find((x) => x.id === "fin");
  if (fin) Object.assign(fin, { minutes: 20, tool: "exercices", label: "Exercices du jour, puis carnet d'erreurs", detail: "10 exercices préparés par Claude à partir du carnet, de l'aide-mémoire, du cours et des tests" });
  return slots;
}

function tcfWeekdayBase(iso: string, w: Week): Slot[] {
  const d = weekday(iso);
  const writing = d === 2 ? "tâches 1 et 2" : d === 4 ? "exercices de grammaire de la semaine et réécriture d'une copie corrigée" : "tâche 3";
  const oral = d === 2 ? "tâche 2" : d === 4 ? "tâche 1" : "tâche 3";
  return [
    { id: "am", time: "05:15", minutes: 45, group: "matin", lang: "tcf", topic: d === 4 ? "tcf-grammaire" : d === 2 ? "tcf-ee12" : "tcf-ee3", label: d === 4 ? "Grammaire et réécriture d'une copie corrigée" : `Expression écrite chronométrée : ${writing}`, detail: d === 4 ? w.grammar : undefined },
    { id: "t1", time: "Trajet aller", minutes: 30, group: "trajet", lang: "tcf", topic: "tcf-co", label: "Compréhension orale", detail: iso >= "2027-01-04" ? "Séries du pack Gold" : "Exercices TCF sur téléphone (RFI, TV5Monde)" },
    { id: "t2", time: "Trajet aller", minutes: 60, group: "trajet", lang: "tcf", topic: "fr-podcast", label: "Podcast français de niveau C1-C2" },
    { id: "midi", time: "Pause déjeuner", minutes: 20, group: "midi", lang: "tcf", topic: "tcf-ce", label: "Compréhension écrite : un texte et ses questions, chronométré" },
    { id: "t4", time: "Trajet retour", minutes: 75, group: "trajet", lang: "tcf", topic: "fr-podcast", label: "Podcast français et relecture mentale du carnet d'erreurs" },
    { id: "en", time: "Trajet retour", minutes: 15, group: "trajet", lang: "ielts", topic: "en-maintien", label: "Maintien de l'anglais", detail: "BBC 6 Minute English ou BBC Global News Podcast" },
    { id: "pm", time: "20:30", minutes: 45, group: "soir", lang: "tcf", topic: d === 2 ? "tcf-eo2" : d === 4 ? "tcf-eo1" : "tcf-eo3", label: `Expression orale : ${oral}`, detail: "S'enregistrer, transcrire, corriger" },
    { id: "fin", time: "21:15", minutes: 15, group: "soir", lang: "tcf", topic: "carnet", label: "Carnet d'erreurs, puis lecture du sujet du lendemain" },
  ];
}

function ieltsWeekday(iso: string, w: Week): Slot[] {
  const d = weekday(iso);
  const writing = d === 2 || d === 4 ? "Writing Task 1 (20 min) et réécriture d'une copie corrigée" : "Writing Task 2 chronométrée (40 min)";
  const speaking = d === 1 || d === 3 ? "Speaking Part 2 (2 min) et Part 3" : d === 5 ? "Speaking : les 3 parts d'affilée" : "Speaking Part 1";
  return [
    { id: "am", time: "05:15", minutes: 45, group: "matin", lang: "ielts", topic: d === 2 || d === 4 ? "ielts-task1" : "ielts-task2", label: writing },
    { id: "t1", time: "Trajet aller", minutes: 30, group: "trajet", lang: "ielts", topic: "ielts-listening", label: "Listening : une section d'un test officiel" },
    { id: "t2", time: "Trajet aller", minutes: 60, group: "trajet", lang: "ielts", topic: "en-podcast", label: "Podcast anglais" },
    { id: "midi", time: "Pause déjeuner", minutes: 20, group: "midi", lang: "ielts", topic: "ielts-reading", label: "Reading : un passage et ses questions, chronométré" },
    { id: "t4", time: "Trajet retour", minutes: 90, group: "trajet", lang: "ielts", topic: "en-podcast", label: "Podcast anglais, idées notées pour la Task 2" },
    { id: "pm", time: "20:30", minutes: 45, group: "soir", lang: "ielts", topic: "ielts-speaking", label: speaking, detail: "S'enregistrer, transcrire, corriger" },
    { id: "fin", time: "21:15", minutes: 15, group: "soir", lang: "ielts", topic: "carnet", label: "Carnet d'erreurs, puis lecture du sujet du lendemain" },
  ];
}

/** Semaine de finition IELTS (22 au 26/03) : programme allégé jour par jour. */
const IELTS_FINISH: Record<string, Slot[]> = {
  "2027-03-22": [
    { id: "t2", time: "Trajets", minutes: 60, group: "trajet", topic: "en-podcast", lang: "ielts", label: "Podcast anglais" },
    { id: "fin", time: "21:00", minutes: 30, group: "soir", topic: "carnet", lang: "ielts", label: "Relecture du carnet d'erreurs" },
  ],
  "2027-03-23": [
    { id: "pm", time: "20:30", minutes: 15, group: "soir", topic: "ielts-speaking", lang: "ielts", label: "Simulation complète du Speaking (3 parts)" },
    { id: "t2", time: "Trajets", minutes: 60, group: "trajet", topic: "en-podcast", lang: "ielts", label: "Podcast anglais" },
  ],
  "2027-03-24": [
    { id: "t1", time: "Trajet aller", minutes: 30, group: "trajet", topic: "ielts-listening", lang: "ielts", label: "Listening léger : une section" },
    { id: "fin", time: "21:00", minutes: 30, group: "soir", topic: "carnet", lang: "ielts", label: "Relecture du carnet d'erreurs" },
  ],
  "2027-03-25": [
    { id: "rev", time: "Soir", minutes: 30, group: "soir", topic: "ielts-revision", lang: "ielts", label: "Révision légère : phrases clés et registres des lettres", detail: "Dernier jour de révision : rien de nouveau ensuite" },
  ],
  "2027-03-26": [
    { id: "prep", time: "Soir", minutes: null, group: "soir", topic: "veille-examen", lang: null, label: "Préparer la convocation, la pièce d'identité et le trajet ; se coucher tôt" },
  ],
};

export function dayPlan(iso: string): DayPlan | null {
  const program = programOf(iso);
  if (!program) return null;
  const week = weekOf(iso);
  const phase = phaseOf(iso);
  const d = weekday(iso);
  const k = (id: string) => `${iso}:${id}`;
  const base = { date: iso, program, week, phase };

  if (iso === TCF_DATE) {
    return {
      ...base, kind: "examen", title: "Jour du TCF Canada",
      items: [{ key: k("examen"), time: "Journée", minutes: null, label: "Passer le TCF Canada", detail: "Objectif NCLC 10 : 549 en compréhension, 16/20 en expression", lang: "tcf", group: "examen", topic: "examen-tcf" }],
      tip: "Lisez les réponses proposées avant d'écouter ou de lire le document.",
    };
  }
  if (iso === IELTS_DATE) {
    return {
      ...base, kind: "examen", title: "Jour de l'IELTS General Training",
      items: [{ key: k("examen"), time: "Journée", minutes: null, label: "Passer l'IELTS General Training", detail: "Objectif CLB 9 : Listening 8,0 ; Reading 7,0 ; Writing 7,0 ; Speaking 7,0", lang: "ielts", group: "examen", topic: "examen-ielts" }],
      tip: "Writing : commencez par la Task 2, qui compte double.",
    };
  }
  if (!week) return null;

  const dated: DayItem[] = [];
  const ref = DATED_SENDS[iso];
  if (ref) {
    const s = week.sends[Number(ref.split(":e")[1])];
    if (s) dated.push({ key: ref, time: "À faire", minutes: null, label: s.label, detail: s.subject, lang: program.id, group: "jalon", topic: "jalon:" + ref });
  }
  const withKeys = (slots: Slot[]): DayItem[] => slots.map(({ id, ...s }) => ({ ...s, key: k(id) }));

  // Fin de programme allégée.
  if (IELTS_FINISH[iso]) {
    return { ...base, kind: "repos", title: `${DAY_NAMES[d]} · finition`, items: [...dated, ...withKeys(IELTS_FINISH[iso])], tip: "Révision légère et gestion du stress : rien de nouveau après le 25/03." };
  }
  if (program.id === "tcf" && iso >= "2027-02-13") {
    return {
      ...base, kind: "repos", title: `${DAY_NAMES[d]} · repos avant le TCF`,
      items: [{ key: k("repos"), time: "Journée", minutes: null, label: "Repos : relecture légère du carnet d'erreurs", lang: "tcf", group: "weekend", topic: "veille-examen" }],
      tip: "Arrivez reposé le 15/02 : rien de nouveau.",
    };
  }

  if (d === 6 && week.cible) {
    const c = CIBLE[week.cible];
    return {
      ...base, kind: "samedi", title: "Samedi · examen C2 de la semaine",
      items: [
        ...dated,
        {
          key: k("matin"), time: "08:00", minutes: c.samedi, label: week.saturday?.label ?? c.label, lang: "tcf", group: "weekend", topic: "tcf-samedi", tool: "tcf", epreuve: c.epreuve,
          detail: `Dans l'onglet TCF Canada : ${c.task ? "sujet plus exigeant, corrigé avec la grille du niveau C2" : "série complète de questions B2 à C2"}`,
        },
        { key: k("correction"), time: "11:00", minutes: 45, label: "Correction de l'examen", lang: "tcf", group: "weekend", topic: "correction" },
        withKeys([revision("17:00")])[0],
      ],
      tip: "Un examen sur la seule activité de la semaine, au niveau C2 : il mesure ce que les séances ont apporté.",
    };
  }

  if (d === 6) {
    const items: DayItem[] = [...dated];
    if (week.saturday) {
      const app = program.id === "tcf" && iso <= TCF_LAST_NEW;
      items.push({
        key: k("matin"), time: "08:00", minutes: 180, label: week.saturday.label,
        detail: app
          ? week.saturday.mock ? "Dans l'onglet TCF Canada : examen blanc complet, résultats enregistrés dans Scores" : "Dans l'onglet TCF Canada : compréhension la plus faible (39 questions) et EE tâche 3"
          : week.saturday.mock ? "En conditions réelles, chronomètre lancé" : "Chronométré",
        lang: program.id, group: "weekend", topic: program.id + (week.saturday.mock ? "-blanc" : "-samedi"), ...(app ? { tool: "tcf" as const } : {}),
      });
      items.push({ key: k("correction"), time: "15:00", minutes: 60, label: "Correction et carnet d'erreurs", lang: program.id, group: "weekend", topic: "correction" });
    }
    return { ...base, kind: "samedi", title: `Samedi · ${week.saturday?.mock ? "examen blanc" : "entraînement"}`, items };
  }

  if (d === 7 && week.cible) {
    return {
      ...base, kind: "dimanche", title: "Dimanche · rattrapage et bilan",
      items: [
        ...dated,
        { key: k("grammaire"), time: "15:00", minutes: 45, label: `Grammaire de la semaine : ${week.grammar}`, lang: "tcf", group: "weekend", topic: "tcf-grammaire", optional: true },
        { key: k("shadowing"), time: "16:00", minutes: 30, label: "Shadowing en français : répéter à voix haute un extrait audio", lang: "tcf", group: "weekend", topic: "shadowing", optional: true },
        withKeys([revision("17:00")])[0],
        { key: k("bilan"), time: "20:00", minutes: null, label: "Envoyer le bilan de la semaine à Claude (séances, copies, score du samedi)", lang: null, group: "weekend", topic: "bilan" },
      ],
      tip: "Les séances non faites de la semaine apparaissent en haut : c'est le jour pour les rattraper.",
    };
  }

  if (d === 7) {
    const study: DayItem[] =
      program.id === "tcf"
        ? [
            { key: k("grammaire"), time: "15:00", minutes: 60, label: `Grammaire de la semaine : ${week.grammar}`, lang: "tcf", group: "weekend", topic: "tcf-grammaire" },
            { key: k("shadowing"), time: "16:00", minutes: 30, label: "Shadowing en français : répéter à voix haute un extrait audio", lang: "tcf", group: "weekend", topic: "shadowing" },
          ]
        : [{ key: k("shadowing"), time: "15:00", minutes: 60, label: "30 min de shadowing et révision du vocabulaire", lang: "ielts", group: "weekend", topic: "shadowing" }];
    return {
      ...base, kind: "dimanche", title: "Dimanche · révision et bilan",
      items: [
        ...dated,
        ...study,
        ...(program.id === "tcf" && iso <= TCF_LAST_NEW
          ? [{ key: k("test"), time: "11:00", minutes: 30, label: "Test TCF Canada : votre point faible", detail: "L'épreuve de compréhension la plus éloignée de l'objectif (onglet TCF Canada)", lang: "tcf" as const, group: "weekend" as const, topic: "tcf-test", tool: "tcf" as const }]
          : []),
        { key: k("carnet"), time: "Après-midi", minutes: 15, label: "Relire le carnet d'erreurs", detail: "Une erreur revenue 3 fois devient un exercice ciblé la semaine suivante", lang: program.id, group: "weekend", topic: "carnet" },
        { key: k("bilan"), time: "20:00", minutes: null, label: "Envoyer le bilan de la semaine à Claude (scores et copies)", lang: null, group: "weekend", topic: "bilan" },
      ],
    };
  }

  const slots = program.id === "tcf" ? tcfWeekday(iso, week) : ieltsWeekday(iso, week);
  return {
    ...base, kind: "semaine", title: `${DAY_NAMES[d]} · ${program.id === "tcf" ? "TCF" : "IELTS"}`,
    items: [...dated, ...withKeys(slots)],
    tip: week.cible
      ? "Une séance manquée se rattrape un autre jour de la semaine ; deux séances le même jour, c'est permis. Le reste est facultatif."
      : program.id === "tcf" && iso > "2027-02-12" ? "Rien de nouveau : relisez le carnet d'erreurs." : "Si vous partez avant 6 h, faites l'écriture du matin à 20:30 et l'oral en 15 minutes juste après.",
  };
}

/** Clés de toutes les tâches d'une semaine : créneaux des jours + envois. */
export function weekKeys(w: Week): string[] {
  const keys = new Set<string>();
  for (let d = w.from; d <= w.to; d = addDays(d, 1)) requiredItems(dayPlan(d)).forEach((i) => keys.add(i.key));
  w.sends.forEach((_, i) => keys.add(sendKey(w, i)));
  return [...keys];
}

export function programKeys(p: Program): string[] {
  const keys = new Set<string>();
  for (let d = p.from; d <= p.to; d = addDays(d, 1)) requiredItems(dayPlan(d)).forEach((i) => keys.add(i.key));
  p.weeks.forEach((w) => w.sends.forEach((_, i) => keys.add(sendKey(w, i))));
  return [...keys];
}

export function allKeys(): string[] {
  return [...new Set([...programKeys(TCF), ...programKeys(IELTS)])];
}

/** Tâches qui comptent dans la progression (les facultatives sont exclues). */
export function requiredItems(p: DayPlan | null): DayItem[] {
  return p ? p.items.filter((i) => !i.optional) : [];
}

/** Clés des séances de l'activité d'une semaine. */
export function seanceKeys(w: Week): string[] {
  const keys: string[] = [];
  for (let d = w.from; d <= w.to; d = addDays(d, 1)) dayPlan(d)?.items.forEach((i) => i.seance && keys.push(i.key));
  return keys;
}

/** Séances de la semaine déjà faites, quel que soit le jour où elles l'ont été. */
export const seancesDone = (w: Week, done: Set<string>) => seanceKeys(w).filter((k) => done.has(k)).length;

/**
 * Clés des tâches dues jusqu'au jour donné inclus (pour mesurer le retard). Les séances de l'activité de la
 * semaine ne sont dues qu'une fois la semaine finie : elles se placent librement.
 */
export function keysUntil(iso: string): string[] {
  const keys = new Set<string>();
  for (const d of programDays()) {
    if (d > iso) break;
    const end = weekOf(d)?.to ?? d;
    requiredItems(dayPlan(d)).forEach((i) => (!i.seance || end <= iso) && keys.add(i.key));
  }
  return [...keys];
}

/** Jours consécutifs entièrement faits, en remontant depuis aujourd'hui (ou hier si aujourd'hui n'est pas fini). */
export function streak(today: string, done: Set<string>): number {
  // Un jour compte s'il est fait ; une séance compte dès que la semaine en a fait autant, quel que soit le jour.
  const full = (iso: string) => {
    const p = dayPlan(iso);
    if (!p || !p.items.length) return false;
    return requiredItems(p).every((i) => (i.seance && p.week ? seancesDone(p.week, done) >= i.seance : done.has(i.key)));
  };
  let d = clampToProgram(today);
  if (!full(d)) d = addDays(d, -1);
  let n = 0;
  while (d >= PROGRAM_START && full(d)) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}

// ---------------------------------------------------------------- niveaux NCLC / CLB

type Scale = Array<[number, number]>; // [seuil minimal, niveau], du plus haut au plus bas

const TCF_SCALE: Scale[] = [
  [[549, 10], [523, 9], [503, 8], [458, 7], [398, 6], [369, 5], [331, 4]], // CO
  [[549, 10], [524, 9], [499, 8], [453, 7], [406, 6], [375, 5], [342, 4]], // CE
  [[16, 10], [14, 9], [12, 8], [10, 7], [7, 6], [6, 5], [4, 4]], // EE
  [[16, 10], [14, 9], [12, 8], [10, 7], [7, 6], [6, 5], [4, 4]], // EO
];

const IELTS_SCALE: Scale[] = [
  [[8.5, 10], [8, 9], [7.5, 8], [6, 7], [5.5, 6], [5, 5], [4.5, 4]], // Listening
  [[8, 10], [7, 9], [6.5, 8], [6, 7], [5, 6], [4, 5], [3.5, 4]], // Reading
  [[7.5, 10], [7, 9], [6.5, 8], [6, 7], [5.5, 6], [5, 5], [4, 4]], // Writing
  [[7.5, 10], [7, 9], [6.5, 8], [6, 7], [5.5, 6], [5, 5], [4, 4]], // Speaking
];

function level(scale: Scale, v: number | null | undefined): number | null {
  if (v == null || Number.isNaN(v)) return null;
  for (const [min, lvl] of scale) if (v >= min) return lvl;
  return 0;
}

export const SKILLS = {
  tcf: [
    { id: "co", label: "CO", name: "Compréhension orale", max: 699 },
    { id: "ce", label: "CE", name: "Compréhension écrite", max: 699 },
    { id: "ee", label: "EE", name: "Expression écrite", max: 20 },
    { id: "eo", label: "EO", name: "Expression orale", max: 20 },
  ],
  ielts: [
    { id: "l", label: "Listening", name: "Listening", max: 9 },
    { id: "r", label: "Reading", name: "Reading", max: 9 },
    { id: "w", label: "Writing", name: "Writing", max: 9 },
    { id: "s", label: "Speaking", name: "Speaking", max: 9 },
  ],
} as const;

/** Niveau (NCLC pour le TCF, CLB pour l'IELTS) de chaque compétence. */
export function levels(exam: Lang, scores: Array<number | null>): Array<number | null> {
  return (exam === "tcf" ? TCF_SCALE : IELTS_SCALE).map((s, i) => level(s, scores[i]));
}

/** Niveau retenu = celui de la compétence la plus faible (null si une note manque). */
export function overallLevel(exam: Lang, scores: Array<number | null>): { level: number | null; weakest: number[] } {
  const lv = levels(exam, scores);
  const known = lv.filter((l): l is number => l != null);
  if (!known.length) return { level: null, weakest: [] };
  const min = Math.min(...known);
  return { level: lv.every((l) => l != null) ? min : null, weakest: lv.flatMap((l, i) => (l === min ? [i] : [])) };
}

export const TARGET_LEVEL: Record<Lang, number> = { tcf: 10, ielts: 9 };

export interface TrainingScore {
  id: string;
  exam: Lang;
  label: string;
  takenOn: string | null;
  scores: Array<number | null>;
  notes: string;
}

export const SCORE_PRESETS: Record<Lang, Array<{ label: string; date?: string }>> = {
  tcf: [
    { label: "Diagnostic" }, { label: "Examen blanc 1", date: "2026-11-28" }, { label: "Examen blanc 2", date: "2026-12-05" }, { label: "Examen blanc 3", date: "2026-12-12" }, { label: "Examen blanc 4", date: "2026-12-19" }, { label: "Examen blanc 5", date: "2026-12-26" }, { label: "Examen blanc 6", date: "2027-01-02" }, { label: "Examen blanc 7", date: "2027-01-09" }, { label: "Examen blanc 8", date: "2027-01-16" }, { label: "Examen blanc 9", date: "2027-01-23" }, { label: "Examen blanc 10", date: "2027-01-30" }, { label: "Examen blanc 11", date: "2027-02-06" },
    { label: "TCF Canada officiel", date: TCF_DATE },
  ],
  ielts: [{ label: "Diagnostic" }, { label: "Examen blanc 1", date: "2027-03-06" }, { label: "Examen blanc 2", date: "2027-03-20" }, { label: "IELTS officiel", date: IELTS_DATE }],
};

// ---------------------------------------------------------------- carnet d'erreurs

export interface ErrorEntry {
  id: string;
  exam: Lang;
  skill: string;
  wrong: string;
  correct: string;
  rule: string;
  count: number;
  mastered: boolean;
  createdAt: string;
}

/** Leçon de l'aide-mémoire (texte Markdown collé depuis un correcteur). */
export interface MemoEntry {
  id: string;
  exam: Lang;
  title: string;
  body: string;
  createdAt: string;
}

export const ERROR_SKILLS: Record<Lang, string[]> = {
  tcf: ["Expression écrite", "Expression orale", "Compréhension orale", "Compréhension écrite", "Grammaire", "Vocabulaire"],
  ielts: ["Writing", "Speaking", "Listening", "Reading", "Grammar", "Vocabulary"],
};

/** Seuil à partir duquel une erreur devient un exercice ciblé la semaine suivante. */
export const ERROR_REPEAT_THRESHOLD = 3;
