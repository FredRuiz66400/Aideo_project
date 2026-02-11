import { DISPOSITIFS } from "@/data/dispositifs";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import type { AideEligible, PrioriteAide } from "@/types/aides";

export interface PersistedAssessment {
  estimation: {
    min: number;
    max: number;
  };
  aides: AideEligible[];
}

type RawResultRow = {
  program_id: string;
  priority: PrioriteAide;
  explanation: string | null;
  amount_min: number | null;
  amount_max: number | null;
};

/**
 * Récupère un résultat persisté en base, protégé par runId + token.
 */
export async function getPersistedAssessmentByToken(
  runId: string,
  runToken: string
): Promise<PersistedAssessment | null> {
  const supabase = createAdminSupabaseClient();
  if (!supabase) return null;

  const { data: run, error: runError } = await supabase
    .from("assessment_runs")
    .select("id, estimation_min, estimation_max")
    .eq("id", runId)
    .eq("public_token", runToken)
    .single();

  if (runError || !run) return null;

  const { data: rows, error: rowsError } = await supabase
    .from("assessment_results")
    .select("program_id, priority, explanation, amount_min, amount_max")
    .eq("run_id", runId);

  if (rowsError) return null;

  const aides = ((rows ?? []) as RawResultRow[]).map((row) => {
    const dispo = DISPOSITIFS[row.program_id];
    return {
      id: row.program_id,
      nom: dispo?.nom ?? row.program_id,
      description: dispo?.description ?? "Aide potentiellement mobilisable.",
      montantMinAnnuel: row.amount_min ?? undefined,
      montantMaxAnnuel: row.amount_max ?? undefined,
      organisme: dispo?.organisme ?? "Organisme compétent",
      lienDemarche: dispo?.lienDemarche ?? "https://www.service-public.fr/",
      priorite: row.priority,
      explication: row.explanation ?? undefined,
    } satisfies AideEligible;
  });

  return {
    estimation: {
      min: run.estimation_min ?? 0,
      max: run.estimation_max ?? 0,
    },
    aides,
  };
}
