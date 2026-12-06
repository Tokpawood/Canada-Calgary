/**
 * Ressources propres à chaque exercice du programme par activité : l'endroit exact de l'application (kit,
 * banque de sujets, test du jour, carnet) et les sites utiles pour cette tâche précise.
 */
import { isTestSeance, tourOf, weekOf, type Cible, type DayItem } from "./formation";
import type { Resource } from "./formationGuide";
import { KIT_MODELES, kitPlanFor, kitTemplate } from "./kitT1";

const W = {
  fei: { name: "Exemples d'épreuves du TCF (France Éducation international)", url: "https://www.france-education-international.fr/test/exemples-epreuves-tcf", note: "Sujets officiels : le format exact de l'épreuve" },
  conjugueur: { name: "Le Conjugueur (Le Figaro)", url: "https://leconjugueur.lefigaro.fr", note: "Vérifier une conjugaison : subjonctif, conditionnel passé, temps du passé" },
  synonymes: { name: "CNRTL · synonymes", url: "https://www.cnrtl.fr/synonymie/", note: "Remplacer un verbe passe-partout, éviter les répétitions" },
  voltaire: { name: "Projet Voltaire", url: "https://www.projet-voltaire.fr", note: "Orthographe et accords : 10 minutes après la séance" },
  tv5: { name: "TV5Monde · Apprendre le français", url: "https://apprendre.tv5monde.com", note: "Exercices B2 et C1, documents authentiques" },
  rfi: { name: "RFI · Le français facile", url: "https://francaisfacile.rfi.fr", note: "Écoute de type TCF, avec transcription" },
  rfiDebat: { name: "RFI · « Appels sur l'actualité », « Débat africain »", url: "https://www.rfi.fr/fr/podcasts", note: "Débats : arguments et formules pour défendre un avis" },
  ohdio: { name: "Radio-Canada OHdio", url: "https://ici.radio-canada.ca/ohdio", note: "Entretiens et accent canadien, comme à l'examen" },
  franceCulture: { name: "France Culture (débats et idées)", url: "https://www.radiofrance.fr/franceculture", note: "C2 : argumentation nuancée" },
  conversation: { name: "The Conversation France", url: "https://theconversation.com/fr", note: "Articles argumentés : idées et exemples pour la tâche 3, textes de CE" },
  courrier: { name: "Courrier international", url: "https://www.courrierinternational.com", note: "C2 : textes denses, style et nuance" },
  packGold: { name: "Pack Gold · formation-tcfcanada.com", url: "https://formation-tcfcanada.com", note: "Séries de CO et CE au format officiel" },
} satisfies Record<string, Resource>;

const app = (name: string, tab: string, note: string, kind?: string): Resource => ({ name, note, app: { tab, kind } });

const TEST = app("Onglet TCF Canada · test du jour", "tcf", "Sujet au format officiel, corrigé par Claude ; les fautes partent seules dans le carnet");
const CARNET = app("Onglet Carnet d'erreurs", "carnet", "Les fautes à ne plus refaire, classées par compétence");
const MEMO = app("Onglet Aide-mémoire", "memo", "Carnet d'erreurs et boîte à outils, leçons de synthèse");

/** Ressources de l'activité de la semaine, hors kit. */
function parCible(c: Cible, date: string): Resource[] {
  const gold = date >= "2027-01-05" ? [W.packGold] : [];
  switch (c) {
    case "ee1":
      return [app("Kit C2 du message, en entier", "sujets", "Onglet Sujets · Écrit · tâche 1 : registres, connecteurs, 12 templates, pièges", "ee1"), W.fei, W.conjugueur, W.synonymes];
    case "ee2":
      return [app("Banque de sujets de la tâche 2", "sujets", "Onglet Sujets · Écrit · tâche 2 : consigne, méthodologie, 12 sujets", "ee2"), W.fei, W.conjugueur, W.voltaire, W.tv5];
    case "ee3":
      return [app("Banque de sujets de la tâche 3", "sujets", "Onglet Sujets · Écrit · tâche 3 : 36 sujets à deux documents, phrases de départ", "ee3"), W.conversation, W.courrier, W.synonymes, W.fei];
    case "eo1":
      return [app("Questions de l'entretien dirigé", "sujets", "Onglet Sujets · Oral · tâche 1 : questions et phrases de départ", "eo1"), W.ohdio, W.rfi, W.fei];
    case "eo2":
      return [app("Situations de la tâche 2", "sujets", "Onglet Sujets · Oral · tâche 2 : 12 situations, formes de questions", "eo2"), W.ohdio, W.rfi, W.fei];
    case "eo3":
      return [app("Questions d'opinion de la tâche 3", "sujets", "Onglet Sujets · Oral · tâche 3 : 36 questions, plan en 4 temps", "eo3"), W.rfiDebat, W.franceCulture, W.conversation];
    case "co":
      return [...gold, W.rfi, W.tv5, W.ohdio, W.fei];
    case "ce":
      return [...gold, W.tv5, W.conversation, W.courrier, W.fei];
  }
}

/**
 * Ressources de la tâche, ou null pour garder celles du guide général (semaines d'avant le programme par
 * activité, podcasts, anglais…).
 */
export function ressourcesFor(date: string, item: Pick<DayItem, "seance" | "tool" | "topic" | "key">): Resource[] | null {
  const week = weekOf(date);
  if (!week?.cible) return null;
  const c = week.cible;
  if (item.seance) {
    const own = parCible(c, date);
    if (isTestSeance(item.seance) && c !== "ee1") return [TEST, ...own];
    if (c === "ee1") {
      const p = kitPlanFor(tourOf(week), item.seance);
      const t = kitTemplate(p.template);
      const modele = KIT_MODELES.find((m) => t && m.titre.includes(t.titre.split(/[,:]/)[0].trim()));
      return [
        ...(t ? [app(`Kit C2 · template n° ${t.n} « ${t.titre} »`, "sujets", "Affiché dans la séance ; à revoir à voix haute, puis de mémoire", "ee1")] : []),
        ...(modele ? [app(`Copie modèle C2 : ${modele.titre}`, "sujets", "Kit C2 · copies modèles commentées", "ee1")] : []),
        app("Kit C2 · pièges et relecture en 2 minutes", "sujets", "Les erreurs déjà faites dans vos copies, et l'ordre de relecture", "ee1"),
        ...own.slice(1),
      ];
    }
    return own;
  }
  if (item.key.endsWith(":matin")) return [TEST, ...parCible(c, date)];
  if (item.key.endsWith(":rev"))
    return [app("Onglet Exercices du jour", "exercices", "10 exercices tirés du carnet, de l'aide-mémoire, du cours et des tests"), CARNET, MEMO];
  if (item.key.endsWith(":correction")) return [TEST, CARNET];
  if (item.topic === "tcf-grammaire")
    return [
      app("Exercices de grammaire de la semaine", "sujets", "Onglet Sujets · Grammaire : phrases à transformer, réponses à dévoiler", "gram"),
      { name: "Grammaire progressive du français, perfectionnement (CLE International)", note: "Le chapitre de la grammaire de la semaine" },
      W.conjugueur,
      W.voltaire,
    ];
  return null;
}
