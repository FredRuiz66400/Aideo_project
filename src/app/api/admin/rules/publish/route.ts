import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminApiRequest } from "@/lib/admin/auth";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

const publishRuleSchema = z.object({
  program_id: z.string().min(2).max(64),
  version: z.string().min(1).max(64),
  rule_tree: z.record(z.unknown()),
  effective_from: z.string().optional(),
  effective_to: z.string().optional(),
});

export async function POST(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Accès admin refusé." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON invalide." }, { status: 400 });
  }

  const parsed = publishRuleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 500 });
  }

  const payload = parsed.data;

  await supabase
    .from("eligibility_rules")
    .update({ is_active: false, updated_at: new Date().toISOString() })
    .eq("program_id", payload.program_id)
    .eq("is_active", true);

  const { data, error } = await supabase
    .from("eligibility_rules")
    .insert({
      program_id: payload.program_id,
      version: payload.version,
      rule_tree: payload.rule_tree,
      is_active: true,
      effective_from: payload.effective_from ?? null,
      effective_to: payload.effective_to ?? null,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Publication impossible de la règle." }, { status: 500 });
  }

  await supabase.from("audit_events").insert({
    event_type: "admin_rule_publish",
    metadata: {
      program_id: payload.program_id,
      version: payload.version,
    },
  });

  return NextResponse.json({ rule: data });
}
