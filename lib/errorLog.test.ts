import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { logErrors } from "./errorLog";

/** Faux client Supabase : une table training_error en mémoire. */
function fake(rows: Array<{ id: string; wrong: string; count: number }>) {
  const updates: Array<{ id: string; patch: Record<string, unknown> }> = [];
  const inserts: Array<Record<string, unknown>> = [];
  const client = {
    from: () => ({
      select: () => ({ eq: () => ({ eq: async () => ({ data: rows, error: null }) }) }),
      update: (patch: Record<string, unknown>) => ({
        eq: async (_: string, id: string) => {
          updates.push({ id, patch });
          return { error: null };
        },
      }),
      insert: async (r: Array<Record<string, unknown>>) => {
        inserts.push(...r);
        return { error: null };
      },
    }),
  } as unknown as SupabaseClient;
  return { client, updates, inserts };
}

describe("envoi des fautes au carnet", () => {
  it("ajoute les nouvelles, fait remonter celles déjà notées, sans doublon", async () => {
    const { client, updates, inserts } = fake([{ id: "err-1", wrong: "Malgré qu'il pleut", count: 2 }]);
    const out = await logErrors(client, "d1", [
      { skill: "Grammaire", wrong: "malgré qu'il pleut", correct: "Bien qu'il pleuve", rule: "bien que + subjonctif" },
      { skill: "Orthographe", wrong: "L'entré", correct: "L'entrée", rule: "noms en -ée" },
      { skill: "Orthographe", wrong: "l'entré ", correct: "L'entrée", rule: "doublon" },
      { skill: "Orthographe", wrong: "  ", correct: "", rule: "vide" },
    ]);
    expect(out.bumped).toEqual(["err-1"]);
    expect(updates[0]).toMatchObject({ id: "err-1", patch: { count: 3, mastered: false } });
    expect(out.added.map((e) => e.wrong)).toEqual(["L'entré"]);
    expect(inserts).toHaveLength(1);
    expect(inserts[0]).toMatchObject({ dossier_id: "d1", exam: "tcf", correct: "L'entrée" });
  });
});
