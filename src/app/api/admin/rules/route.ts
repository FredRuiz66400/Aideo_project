import { NextResponse } from "next/server";
import { isAdminApiRequest } from "@/lib/admin/auth";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Accès admin refusé." }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("eligibility_rules")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Lecture impossible des règles." }, { status: 500 });
  }

  return NextResponse.json({ rules: data ?? [] });
}
