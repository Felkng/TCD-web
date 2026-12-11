import Link from "next/link";
import { listStudents } from "@/lib/data";
import { STUDENT_STATUS_LABELS } from "@/lib/format/student";
import type { StudentStatus } from "@/types/domain";

const STATUS_BADGE_CLASSES: Record<StudentStatus, string> = {
  active: "bg-[#F0FDF4] text-[#1E6B2B] border-[#86EFAC]",
  inactive: "bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]",
  transferred: "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
};

export default async function StudentsPage() {
  const students = await listStudents();

  if (students.length === 0) {
    return (
      <section
        role="status"
        aria-live="polite"
        className="bg-white border border-dashed border-[#D1D5DB] rounded-xl p-10 text-center space-y-2"
      >
        <h2 className="text-base font-bold text-[#111827]">
          Nenhum estudante encontrado
        </h2>
        <p className="text-sm text-[#6B7280]">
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
                className="block bg-white border border-[#E5E7EB] rounded-xl p-4 hover:border-[#2F9E41] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111827] truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-1">
                      {student.registration}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold shrink-0 ${STATUS_BADGE_CLASSES[student.status]}`}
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
