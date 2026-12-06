import { describe, expect, it } from "vitest";
import { IELTS, TCF, addDays, allKeys, dayPlan, keysUntil, levels, overallLevel, programDays, programOf, seancesDone, streak, weekKeys, weekday } from "./formation";

describe("programmes TCF puis IELTS", () => {
  it("13 semaines TCF contiguës du lundi au dimanche", () => {
    expect(TCF.weeks).toHaveLength(13);
    TCF.weeks.forEach((w, i) => {
      expect(weekday(w.from)).toBe(1);
      expect(weekday(w.to)).toBe(7);
      if (i) expect(addDays(TCF.weeks[i - 1].to, 1)).toBe(w.from);
    });
  });

  it("6 semaines IELTS contiguës, du lendemain du TCF à l'examen du 27/03", () => {
    expect(IELTS.weeks).toHaveLength(6);
    expect(IELTS.weeks[0].from).toBe(addDays(TCF.to, 1));
    IELTS.weeks.forEach((w, i) => i && expect(addDays(IELTS.weeks[i - 1].to, 1)).toBe(w.from));
    expect(IELTS.weeks[5].to).toBe("2027-03-27");
    expect(programDays()).toHaveLength(132);
  });

  it("jours TCF : écrit et oral selon le jour, 15 min d'anglais", () => {
    const lundi = dayPlan("2026-11-16")!;
    expect(lundi.program.id).toBe("tcf");
    expect(lundi.items.find((i) => i.key.endsWith(":am"))!.label).toContain("tâche 3");
    expect(lundi.items.find((i) => i.key.endsWith(":en"))!.lang).toBe("ielts");
    expect(dayPlan("2026-11-17")!.items.find((i) => i.key.endsWith(":am"))!.label).toContain("tâches 1 et 2");
    expect(dayPlan("2026-11-19")!.items.find((i) => i.key.endsWith(":pm"))!.label).toContain("tâche 1");
  });

  it("jours IELTS : Task 2 lun/mer/ven, Task 1 mar/jeu, 3 parts du Speaking le vendredi", () => {
    expect(dayPlan("2027-02-17")!.items.find((i) => i.key.endsWith(":am"))!.label).toContain("Task 2");
    expect(dayPlan("2027-02-18")!.items.find((i) => i.key.endsWith(":am"))!.label).toContain("Task 1");
    expect(dayPlan("2027-02-19")!.items.find((i) => i.key.endsWith(":pm"))!.label).toContain("3 parts");
  });

  it("examens blancs : samedis prévus par les deux programmes", () => {
    for (const d of ["2026-11-28", "2026-12-05", "2027-03-06", "2027-03-20"]) expect(dayPlan(d)!.items[0].label).toContain("Examen blanc");
    for (const d of ["2026-12-12", "2026-12-19", "2026-12-26", "2027-01-02", "2027-01-09", "2027-01-16", "2027-01-23", "2027-01-30", "2027-02-06"])
      expect(dayPlan(d)!.items.find((i) => i.key === `${d}:matin`)!.label).toContain("Examen TCF niveau C2");
  });

  it("une activité par semaine dès le 07/12 : EE 1, 2, 3, EO 1, 2, 3, CO, CE, puis on reprend", () => {
    const order = TCF.weeks.slice(3, 12).map((w) => w.cible);
    expect(order).toEqual(["ee1", "ee2", "ee3", "eo1", "eo2", "eo3", "co", "ce", "ee1"]);
    const lundi = dayPlan("2026-12-07")!;
    expect(lundi.items[0]).toMatchObject({ key: "2026-12-07:focus", seance: 1, label: "Séance 1/5 · Expression écrite, tâche 1 : remercier" });
    expect(lundi.items.filter((i) => !i.optional).map((i) => i.key)).toEqual(["2026-12-07:focus", "2026-12-07:rev"]);
    expect(lundi.items.some((i) => i.topic === "anki")).toBe(false);
    expect(dayPlan("2026-12-15")!.items[0].tool).toBe("tcf"); // séance 2 : test de l'application
    expect(dayPlan("2027-02-01")!.items[0].label).toContain("demander des informations"); // 2e tour : formel
    for (const d of ["2026-12-12", "2026-12-13", "2027-01-20"]) expect(dayPlan(d)!.items.some((i) => i.key === `${d}:rev` && i.tool === "exercices")).toBe(true);
    expect(dayPlan("2026-12-24")!.items.some((i) => i.seance)).toBe(false); // semaine allégée : 3 séances
    expect(weekKeys(TCF.weeks[3]).some((k) => k.endsWith(":t2"))).toBe(false); // le facultatif ne compte pas
  });

  it("séances libres dans la semaine : pas de retard avant dimanche, rattrapage compté", () => {
    expect(keysUntil("2026-12-09").some((k) => k === "2026-12-07:focus")).toBe(false);
    expect(keysUntil("2026-12-13")).toContain("2026-12-07:focus");
    const done = new Set(["2026-12-08:focus", "2026-12-09:focus"]); // deux séances faites le mardi et le mercredi
    ["07", "08", "09"].forEach((j) => done.add(`2026-12-${j}:rev`)); // la révision de chaque jour
    expect(seancesDone(TCF.weeks[3], done)).toBe(2);
    expect(streak("2026-12-09", done)).toBe(2); // deux séances : lundi et mardi couverts
    done.add("2026-12-11:focus"); // une troisième, faite en avance
    expect(streak("2026-12-09", done)).toBe(3);
  });

  it("jours d'examen et repos", () => {
    expect(dayPlan("2027-02-15")!.kind).toBe("examen");
    expect(dayPlan("2027-03-27")!.kind).toBe("examen");
    expect(dayPlan("2027-02-13")!.kind).toBe("repos");
    expect(programOf("2027-02-16")!.id).toBe("ielts");
    expect(dayPlan("2026-11-15")).toBeNull();
    expect(dayPlan("2027-03-28")).toBeNull();
  });

  it("tâches datées partagées avec les envois", () => {
    expect(dayPlan("2027-01-04")!.items[0].key).toBe("t8:e0"); // inscription au TCF dès l'ouverture
    expect(dayPlan("2027-01-05")!.items[0].key).toBe("t8:e2"); // achat du pack Gold le lendemain
    expect(dayPlan("2027-01-25")!.items[0].key).toBe("t11:e2");
    expect(dayPlan("2027-03-23")!.items[0].key).toBe("i6:e0");
    const keys = allKeys();
    expect(new Set(keys).size).toBe(keys.length);
    expect(weekKeys(TCF.weeks[7]).filter((k) => k === "t8:e2")).toHaveLength(1);
  });

  it("série de jours complets", () => {
    const done = new Set([...dayPlan("2026-11-16")!.items, ...dayPlan("2026-11-17")!.items].map((i) => i.key));
    expect(streak("2026-11-18", done)).toBe(2);
    expect(streak("2026-11-20", done)).toBe(0);
  });
});

describe("niveaux NCLC et CLB", () => {
  it("TCF : 549 et 16/20 donnent NCLC 10", () => {
    expect(levels("tcf", [549, 548, 16, 15])).toEqual([10, 9, 10, 9]);
    expect(overallLevel("tcf", [600, 600, 18, 15])).toEqual({ level: 9, weakest: [3] });
  });
  it("IELTS : CLB 9 avec 8 / 7 / 7 / 7", () => {
    expect(levels("ielts", [8, 7, 7, 7])).toEqual([9, 9, 9, 9]);
    expect(levels("ielts", [7.5, 6.5, 6.5, 6])).toEqual([8, 8, 8, 7]);
  });
  it("niveau global inconnu si une note manque", () => {
    expect(overallLevel("tcf", [600, null, 16, 16]).level).toBeNull();
  });
});
