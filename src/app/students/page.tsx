import Link from "next/link";
import { listStudents } from "@/lib/data";
import { STUDENT_STATUS_LABELS } from "@/lib/format/student";
import { cn } from "@/lib/utils/cn";
import type { StudentStatus } from "@/types/domain";

const STATUS_BADGE_CLASSES: Record<StudentStatus, string> = {
  active: "bg-primary-light text-primary-text border-primary-border",
  inactive: "bg-subtle text-ink-secondary border-line",
  transferred: "bg-amber-if-light text-amber-if-text border-amber-if-border",
};

export default async function StudentsPage() {
  const students = await listStudents();

  if (students.length === 0) {
    return (
      <section
        role="status"
        aria-live="polite"
        className="bg-surface border border-dashed border-line-strong rounded-xl p-10 text-center space-y-2"
      >
        <h2 className="text-base font-bold text-ink-primary">
          Nenhum estudante encontrado
        </h2>
        <p className="text-sm text-ink-muted">
          Não há registros de estudantes disponíveis no momento.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Lista de estudantes">
      <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {students.map((student) => {
          const statusLabel = STUDENT_STATUS_LABELS[student.status];

          return (
            <li key={student.id}>
              <Link
                href={`/students/${student.id}`}
                className="block bg-surface border border-line rounded-xl p-4 shadow-card hover:border-primary hover:shadow-card-hover transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-ink-primary truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      {student.registration}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-bold shrink-0",
                      STATUS_BADGE_CLASSES[student.status]
                    )}
                  >
                    {statusLabel}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
