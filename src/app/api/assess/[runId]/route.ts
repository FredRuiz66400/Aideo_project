import { NextResponse } from "next/server";
import { getPersistedAssessmentByToken } from "@/lib/assessments/server";

export async function GET(
  request: Request,
  { params }: { params: { runId: string } }
) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  if (!token) {
    return NextResponse.json(
      { error: "Token manquant pour accéder au résultat." },
      { status: 400 }
    );
  }

  const assessment = await getPersistedAssessmentByToken(params.runId, token);
  if (!assessment) {
    return NextResponse.json(
      { error: "Résultat introuvable ou accès non autorisé." },
      { status: 404 }
    );
  }

  return NextResponse.json(assessment);
}
