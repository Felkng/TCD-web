import { cn } from "@/lib/utils/cn";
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
  active: "bg-primary-light text-primary-text border-primary-border",
  inactive: "bg-subtle text-ink-secondary border-line",
  transferred: "bg-amber-if-light text-amber-if-text border-amber-if-border",
};

const MTSS_LABELS: Record<MtssTier, string> = {
  tier1: "Nível 1 (Universal)",
  tier2: "Nível 2 (Apoio Focal)",
  tier3: "Nível 3 (Intensivo)",
};

const MTSS_BADGE_CLASSES: Record<MtssTier, string> = {
  tier1: "bg-primary-light text-primary-text border-primary-border",
  tier2: "bg-amber-if-light text-amber-if-text border-amber-if-border",
  tier3: "bg-alert-bg text-alert-text border-alert-border",
};

const MTSS_CARD_ACCENT: Record<MtssTier, string> = {
  tier1: "border-l-primary",
  tier2: "border-l-amber-if",
  tier3: "border-l-alert bg-alert-bg/30",
};

const MTSS_AVATAR_CLASSES: Record<MtssTier, string> = {
  tier1: "bg-primary-light text-primary-text border-primary-border",
  tier2: "bg-amber-if-light text-amber-if-text border-amber-if-border",
  tier3: "bg-alert-bg text-alert-text border-alert-border",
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
      className={cn(
        "bg-surface rounded-xl border border-line border-l-4 p-4 shadow-card transition-all",
        MTSS_CARD_ACCENT[student.mtssTier],
        onSelect && "cursor-pointer hover:border-primary hover:shadow-card-hover"
      )}
    >
      <header className="flex items-start justify-between gap-3 pb-3 border-b border-line-subtle">
        <div className="flex items-center gap-3 min-w-0">
          <span
            role="img"
            aria-label={`Iniciais de ${student.name}: ${initials}`}
            className={cn(
              "w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold shrink-0",
              MTSS_AVATAR_CLASSES[student.mtssTier]
            )}
          >
            {initials}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-ink-primary truncate">
              {student.name}
            </h3>
            <p className="text-xs text-ink-muted font-medium">
              Matrícula: {student.registration}
            </p>
          </div>
        </div>

        <span
          aria-label={`Status do estudante: ${statusLabel}`}
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-bold shrink-0",
            STATUS_BADGE_CLASSES[student.status]
          )}
        >
          {statusLabel}
        </span>
      </header>

      <dl className="mt-3 space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-ink-muted font-semibold">Nível MTSS</dt>
          <dd>
            <span
              aria-label={`Classificação MTSS: ${mtssLabel}`}
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-bold",
                MTSS_BADGE_CLASSES[student.mtssTier]
              )}
            >
              {mtssLabel}
            </span>
          </dd>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <dt className="text-ink-muted font-semibold">Frequência</dt>
            <dd className="font-bold text-ink-secondary">
              {student.attendanceRate.toFixed(1)}%
            </dd>
          </div>
          <div
            aria-hidden="true"
            className="w-full h-1.5 bg-muted rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{
                width: `${Math.min(100, Math.max(0, student.attendanceRate))}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <dt className="text-ink-muted font-semibold">Entregas de Tarefas</dt>
            <dd className="font-bold text-ink-secondary">
              {student.taskCompletionRate.toFixed(1)}%
            </dd>
          </div>
          <div
            aria-hidden="true"
            className="w-full h-1.5 bg-muted rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-primary-dark"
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
