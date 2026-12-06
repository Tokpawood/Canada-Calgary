import { NextResponse, type NextRequest } from "next/server";
import { errorResponse, requireOwner } from "@/lib/driveRoute";
import { logErrors } from "@/lib/errorLog";
import { exprErrors, type SectionProgress } from "@/lib/tcf";

type Ctx = { params: Promise<{ id: string }> };

/** Ajoute au carnet d'erreurs les fautes d'une section d'expression corrigée (tests corrigés avant l'envoi automatique). */
export async function POST(request: NextRequest, { params }: Ctx) {
  try {
    const { id } = await params;
    const { supabase, dossierId } = await requireOwner();
    const body = (await request.json().catch(() => null)) as { section?: number } | null;
    const { data: row } = await supabase.from("tcf_test").select("progress").eq("dossier_id", dossierId).eq("id", id).maybeSingle();
    const progress = (row?.progress as Record<string, SectionProgress> | undefined) ?? {};
    const si = String(Number(body?.section));
    const result = progress[si]?.result;
    if (!result?.grade) return NextResponse.json({ error: "Aucune correction à reprendre." }, { status: 400 });
    if (result.carnet) return NextResponse.json({ added: [], bumped: [], already: true });
    const out = await logErrors(supabase, dossierId, exprErrors(result));
    progress[si] = { ...progress[si], result: { ...result, carnet: { added: out.added.length, bumped: out.bumped.length } } };
    await supabase.from("tcf_test").update({ progress }).eq("id", id);
    return NextResponse.json(out);
  } catch (e) {
    return errorResponse(e);
  }
}
