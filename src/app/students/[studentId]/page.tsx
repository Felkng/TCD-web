import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import {
  formatStudentDate,
  MTSS_TIER_LABELS,
  STUDENT_STATUS_LABELS,
} from "@/lib/format/student";

type StudentDetailPageProps = {
  params: Promise<{ studentId: string }>;
};

export default async function StudentDetailPage({
  params,
}: StudentDetailPageProps) {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (!student) {
    notFound();
  }

  return (
    <article className="bg-surface border border-line rounded-xl p-4 sm:p-6 shadow-card space-y-6">
      <header className="border-b border-line-subtle pb-4">
        <h2 className="text-xl font-bold text-ink-primary">{student.name}</h2>
        <p className="text-sm text-ink-muted mt-1">
          Ficha detalhada do estudante
        </p>
      </header>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">Identificador</dt>
          <dd className="mt-1 font-medium text-ink-primary break-all">
            {student.id}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">Matrícula</dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {student.registration}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">
            Estado da matrícula
          </dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {STUDENT_STATUS_LABELS[student.status]}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">
            Nível de acompanhamento
          </dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {MTSS_TIER_LABELS[student.mtssTier]}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">Frequência</dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {student.attendanceRate.toFixed(1)}%
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">
            Entregas de tarefas
          </dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {student.taskCompletionRate.toFixed(1)}%
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">
            Identificador da turma
          </dt>
          <dd className="mt-1 font-medium text-ink-primary break-all">
            {student.classroomId}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line">
          <dt className="text-xs font-semibold text-ink-muted">
            Data de cadastro
          </dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {formatStudentDate(student.createdAt)}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line sm:col-span-2">
          <dt className="text-xs font-semibold text-ink-muted">
            Última atualização
          </dt>
          <dd className="mt-1 font-medium text-ink-primary">
            {formatStudentDate(student.updatedAt)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
