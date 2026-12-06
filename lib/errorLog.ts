import type { SupabaseClient } from "@supabase/supabase-js";
import { errorKey } from "./errorImport";
import type { ErrorEntry } from "./formation";
import { newId } from "./ids";

export interface NewError {
  skill: string;
  wrong: string;
  correct: string;
  rule: string;
}

/** Ligne de la table training_error vers une entrée du carnet. */
export function mapErrorRow(r: Record<string, unknown>): ErrorEntry {
  return {
    id: r.id as string,
    exam: r.exam as ErrorEntry["exam"],
    skill: (r.skill as string) ?? "",
    wrong: r.wrong as string,
    correct: (r.correct as string) ?? "",
    rule: (r.rule as string) ?? "",
    count: Number(r.count ?? 1),
    mastered: Boolean(r.mastered),
    createdAt: r.created_at as string,
  };
}

/**
 * Envoie des fautes au carnet d'erreurs TCF : une faute déjà notée (même phrase fautive) voit son compteur
 * monter et redevient « à retravailler » ; une nouvelle est ajoutée.
 */
export async function logErrors(
  supabase: SupabaseClient,
  dossierId: string,
  entries: NewError[],
): Promise<{ added: ErrorEntry[]; bumped: string[] }> {
  const items = entries.filter((e) => e.wrong.trim());
  if (!items.length) return { added: [], bumped: [] };
  const { data: existing } = await supabase.from("training_error").select("id, wrong, count").eq("dossier_id", dossierId).eq("exam", "tcf");
  const byKey = new Map((existing ?? []).map((e) => [errorKey(e.wrong as string), e]));
  const now = new Date().toISOString();
  const added: ErrorEntry[] = [];
  const bumped: string[] = [];
  const seen = new Set<string>();
  for (const err of items) {
    const k = errorKey(err.wrong);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    const old = byKey.get(k);
    if (old) {
      const { error } = await supabase
        .from("training_error")
        .update({ count: Math.min(999, Number(old.count) + 1), mastered: false, updated_at: now })
        .eq("id", old.id);
      if (!error) bumped.push(old.id as string);
    } else
      added.push({
        id: newId("err"),
        exam: "tcf",
        skill: err.skill,
        wrong: err.wrong.slice(0, 500),
        correct: err.correct.slice(0, 500),
        rule: err.rule.slice(0, 500),
        count: 1,
        mastered: false,
        createdAt: now,
      });
  }
  if (added.length) {
    const { error } = await supabase
      .from("training_error")
      .insert(added.map((r) => ({ id: r.id, dossier_id: dossierId, exam: r.exam, skill: r.skill, wrong: r.wrong, correct: r.correct, rule: r.rule })));
    if (error) throw error;
  }
  return { added, bumped };
}
