import type { AideEligible } from "@/types/aides";
import type { Situation } from "@/types/situation";

export interface AssessmentEstimation {
  min: number;
  max: number;
}

export interface AssessApiResponse {
  engineVersion: string;
  aides: AideEligible[];
  estimation: AssessmentEstimation;
  runId: string | null;
  runToken: string | null;
  disclaimer: string;
}

export interface AssessApiRequest {
  situation: Situation;
  persist?: boolean;
}
