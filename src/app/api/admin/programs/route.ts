import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminApiRequest } from "@/lib/admin/auth";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

const programSchema = z.object({
  id: z.string().min(2).max(64),
  name: z.string().min(2).max(200),
  organization: z.string().min(2).max(200),
  official_url: z.string().url(),
  active: z.boolean().optional().default(true),
});

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Accès admin refusé." }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("benefit_programs")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return NextResponse.json({ error: "Lecture impossible des dispositifs." }, { status: 500 });
  }

  return NextResponse.json({ programs: data ?? [] });
}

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

  const parsed = programSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("benefit_programs")
    .upsert(parsed.data, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Écriture impossible du dispositif." }, { status: 500 });
  }

  await supabase.from("audit_events").insert({
    event_type: "admin_program_upsert",
    metadata: { program_id: parsed.data.id },
  });

  return NextResponse.json({ program: data });
}
