import { NextResponse } from "next/server";
import { z } from "zod";
import { calculerAidesEligibles, estimationTotaleAnnuelle } from "@/lib/eligibility/engine";
import type { Situation } from "@/types/situation";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import type { AssessApiResponse } from "@/types/assessment";

const ENGINE_VERSION = "v1.0.0";

const situationSchema = z.object({
  age: z.number().int().min(18).max(120),
  situationFamiliale: z.enum(["seul", "couple", "famille"]),
  vitSeul: z.boolean(),
  departement: z.string().trim().min(1).max(64),
  statutLogement: z.enum(["proprietaire", "locataire", "heberge"]),
  revenusMensuels: z.enum([
    "moins_1000",
    "1000_1500",
    "1500_2000",
    "2000_3000",
    "plus_3000",
  ]),
  aidesDejaPerques: z.boolean(),
  difficultesQuotidien: z.boolean(),
  aideDomicileExistante: z.boolean(),
});

const assessRequestSchema = z.object({
  situation: situationSchema,
  persist: z.boolean().optional().default(true),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }

  const parsed = assessRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Données invalides.",
        details: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const situation = parsed.data.situation as Situation;
  const aides = calculerAidesEligibles(situation);
  const estimation = estimationTotaleAnnuelle(aides);

  let runId: string | null = null;
  let runToken: string | null = null;
  if (parsed.data.persist) {
    const supabase = createAdminSupabaseClient();
    if (supabase) {
      const { data: insertedSituation, error: situationError } = await supabase
        .from("situations")
        .insert({
          user_id: null,
          is_anonymous: true,
          departement: situation.departement,
          payload: situation,
        })
        .select("id")
        .single();

      if (!situationError && insertedSituation?.id) {
        const { data: insertedRun, error: runError } = await supabase
          .from("assessment_runs")
          .insert({
            situation_id: insertedSituation.id,
            engine_version: ENGINE_VERSION,
            estimation_min: estimation.min,
            estimation_max: estimation.max,
            summary: {
              aides_count: aides.length,
              prioritaires_count: aides.filter((a) => a.priorite === "prioritaire").length,
            },
          })
          .select("id, public_token")
          .single();

        if (!runError && insertedRun?.id) {
          runId = insertedRun.id;
          runToken = insertedRun.public_token ?? null;
          if (aides.length > 0) {
            await supabase.from("assessment_results").insert(
              aides.map((aide) => ({
                run_id: insertedRun.id,
                program_id: aide.id,
                priority: aide.priorite,
                explanation: aide.explication ?? null,
                amount_min: aide.montantMinAnnuel ?? null,
                amount_max: aide.montantMaxAnnuel ?? null,
              }))
            );
          }
        }
      }
    }
  }

  const response: AssessApiResponse = {
    engineVersion: ENGINE_VERSION,
    aides,
    estimation,
    runId,
    runToken,
    disclaimer:
      "Aidéo fournit des informations indicatives basées sur les données publiques disponibles. L’éligibilité définitive et l’attribution relèvent des organismes compétents.",
  };

  return NextResponse.json(response);
}
