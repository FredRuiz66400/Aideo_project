import Link from "next/link";
import { ResultatsClient } from "./ResultatsClient";
import { Button } from "@/components/ui/button";
import { calculerAidesEligibles, estimationTotaleAnnuelle } from "@/lib/eligibility/engine";
import { getPersistedAssessmentByToken } from "@/lib/assessments/server";

export default function ResultatsPage({
  searchParams,
}: {
  searchParams: { s?: string; runId?: string; token?: string };
}) {
  const runId = searchParams.runId;
  const token = searchParams.token;
  if (runId && token) {
    return <PersistedResult runId={runId} token={token} />;
  }

  const s = searchParams.s;
  if (!s) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-sans text-xl font-bold text-gray-900">Aucune donnée</h1>
        <p className="mt-2 text-aideo-muted">
          Effectuez d’abord le parcours « Faire le point » pour voir vos résultats.
        </p>
        <Link href="/faire-le-point" className="mt-6 inline-block">
          <Button>Faire le point</Button>
        </Link>
      </div>
    );
  }

  let situationJson: string;
  try {
    situationJson = atob(s);
  } catch {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-aideo-muted">Données invalides. Recommencez le parcours.</p>
        <Link href="/faire-le-point" className="mt-6 inline-block">
          <Button>Faire le point</Button>
        </Link>
      </div>
    );
  }

  let situation: import("@/types/situation").Situation;
  try {
    situation = JSON.parse(situationJson) as import("@/types/situation").Situation;
  } catch {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-aideo-muted">Données invalides. Recommencez le parcours.</p>
        <Link href="/faire-le-point" className="mt-6 inline-block">
          <Button>Faire le point</Button>
        </Link>
      </div>
    );
  }

  const aides = calculerAidesEligibles(situation);
  const estimation = estimationTotaleAnnuelle(aides);
  return <ResultatsClient aides={aides} estimation={estimation} />;
}

async function PersistedResult({ runId, token }: { runId: string; token: string }) {
  const persisted = await getPersistedAssessmentByToken(runId, token);
  if (!persisted) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-sans text-xl font-bold text-gray-900">Résultat indisponible</h1>
        <p className="mt-2 text-aideo-muted">
          Ce résultat n&apos;est plus accessible. Vous pouvez refaire une simulation.
        </p>
        <Link href="/faire-le-point" className="mt-6 inline-block">
          <Button>Faire le point</Button>
        </Link>
      </div>
    );
  }

  return <ResultatsClient aides={persisted.aides} estimation={persisted.estimation} />;
}
