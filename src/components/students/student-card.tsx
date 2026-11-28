"use client";

import type { MtssTier, Student, StudentStatus } from "@/types/domain";

export type StudentCardProps = {
  student: Student;
  onSelect?: (student: Student) => void;
};

const STATUS_LABELS: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

const STATUS_BADGE_CLASSES: Record<StudentStatus, string> = {
  active: "bg-[#F0FDF4] text-[#1E6B2B] border-[#86EFAC]",
  inactive: "bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]",
  transferred: "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
};

const MTSS_LABELS: Record<MtssTier, string> = {
  tier1: "Nível 1 (Universal)",
  tier2: "Nível 2 (Apoio Focal)",
  tier3: "Nível 3 (Intensivo)",
};

const MTSS_BADGE_CLASSES: Record<MtssTier, string> = {
  tier1: "bg-[#F0FDF4] text-[#1E6B2B] border-[#86EFAC]",
  tier2: "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
  tier3: "bg-[#FEF2F2] text-[#CD191E] border-[#FECACA]",
};

const MTSS_CARD_ACCENT: Record<MtssTier, string> = {
  tier1: "border-l-[#2F9E41]",
  tier2: "border-l-[#D97706]",
  tier3: "border-l-[#CD191E] bg-[#FEF2F2]/30",
};

const MTSS_AVATAR_CLASSES: Record<MtssTier, string> = {
  tier1: "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]",
  tier2: "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
  tier3: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function StudentCard({ student, onSelect }: StudentCardProps) {
  const statusLabel = STATUS_LABELS[student.status];
  const mtssLabel = MTSS_LABELS[student.mtssTier];
  const initials = getInitials(student.name);

  return (
    <article
      aria-label={`Estudante ${student.name}, matrícula ${student.registration}, status ${statusLabel}`}
      onClick={onSelect ? () => onSelect(student) : undefined}
      className={`bg-white rounded-xl border border-[#E5E7EB] border-l-[3px] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all ${
        MTSS_CARD_ACCENT[student.mtssTier]
      } ${onSelect ? "cursor-pointer hover:border-[#2F9E41] hover:shadow-md" : ""}`}
    >
      <header className="flex items-start justify-between gap-3 pb-3 border-b border-[#F3F4F6]">
        <div className="flex items-center gap-3 min-w-0">
          <span
            role="img"
            aria-label={`Iniciais de ${student.name}: ${initials}`}
            className={`w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${MTSS_AVATAR_CLASSES[student.mtssTier]}`}
          >
            {initials}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#111827] truncate">
              {student.name}
            </h3>
            <p className="text-xs text-[#6B7280] font-medium">
              Matrícula: {student.registration}
            </p>
          </div>
        </div>

        <span
          aria-label={`Status do estudante: ${statusLabel}`}
          className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold shrink-0 ${STATUS_BADGE_CLASSES[student.status]}`}
        >
          {statusLabel}
        </span>
      </header>

      <dl className="mt-3 space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-[#6B7280] font-semibold">Nível MTSS</dt>
          <dd>
            <span
              aria-label={`Classificação MTSS: ${mtssLabel}`}
              className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold ${MTSS_BADGE_CLASSES[student.mtssTier]}`}
            >
              {mtssLabel}
            </span>
          </dd>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <dt className="text-[#6B7280] font-semibold">Frequência</dt>
            <dd className="font-bold text-[#1F2937]">
              {student.attendanceRate.toFixed(1)}%
            </dd>
          </div>
          <div
            aria-hidden="true"
            className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-[#2F9E41]"
              style={{ width: `${Math.min(100, Math.max(0, student.attendanceRate))}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <dt className="text-[#6B7280] font-semibold">Entregas de Tarefas</dt>
            <dd className="font-bold text-[#1F2937]">
              {student.taskCompletionRate.toFixed(1)}%
            </dd>
          </div>
          <div
            aria-hidden="true"
            className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-[#1E6B2B]"
              style={{
                width: `${Math.min(100, Math.max(0, student.taskCompletionRate))}%`,
              }}
            />
          </div>
        </div>
      </dl>
    </article>
  );
}
