import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utilitaire pour fusionner les classes Tailwind avec clsx */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
