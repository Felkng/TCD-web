import type { MtssTier, StudentStatus } from "@/types/domain";

export const STUDENT_STATUS_LABELS: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

export const MTSS_TIER_LABELS: Record<MtssTier, string> = {
  tier1: "Nível 1 (Universal)",
  tier2: "Nível 2 (Apoio Focal)",
  tier3: "Nível 3 (Intensivo)",
};

export function formatStudentDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}
