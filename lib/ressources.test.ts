import { describe, expect, it } from "vitest";
import { dayPlan } from "./formation";
import { ressourcesFor } from "./ressources";

const res = (d: string, id: string) => {
  const it = dayPlan(d)!.items.find((i) => i.key === `${d}:${id}`)!;
  return ressourcesFor(d, it)!.map((r) => r.name);
};

describe("ressources de chaque exercice", () => {
  it("tâche 1 : le template et la copie modèle du jour, puis les outils de l'écrit", () => {
    const lundi = res("2026-12-07", "focus");
    expect(lundi[0]).toBe("Kit C2 · template n° 6 « Remercier »");
    expect(lundi[1]).toContain("Copie modèle C2 : Amical · Remercier");
    expect(lundi.some((n) => n.startsWith("Le Conjugueur"))).toBe(true);
  });
  it("séances de test, compréhension, révision et samedi", () => {
    expect(res("2026-12-15", "focus")[0]).toBe("Onglet TCF Canada · test du jour");
    expect(res("2027-01-18", "focus")).toContain("RFI · Le français facile");
    expect(res("2027-01-18", "focus")[0]).toContain("Pack Gold"); // acheté le 04/01
    expect(res("2026-12-09", "rev")[0]).toBe("Onglet Exercices du jour");
    expect(res("2026-12-12", "matin")[0]).toBe("Onglet TCF Canada · test du jour");
  });
  it("garde le guide général hors du programme par activité", () => {
    const it = dayPlan("2026-11-23")!.items[0];
    expect(ressourcesFor("2026-11-23", it)).toBeNull();
  });
});
