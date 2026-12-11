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
    <article className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-6">
      <header className="border-b border-[#F3F4F6] pb-4">
        <h2 className="text-xl font-bold text-[#111827]">{student.name}</h2>
        <p className="text-sm text-[#6B7280] mt-1">
          Ficha detalhada do estudante
        </p>
      </header>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">Identificador</dt>
          <dd className="mt-1 font-medium text-[#111827] break-all">
            {student.id}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">Matrícula</dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {student.registration}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Estado da matrícula
          </dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {STUDENT_STATUS_LABELS[student.status]}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Nível de acompanhamento
          </dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {MTSS_TIER_LABELS[student.mtssTier]}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">Frequência</dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {student.attendanceRate.toFixed(1)}%
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Entregas de tarefas
          </dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {student.taskCompletionRate.toFixed(1)}%
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Identificador da turma
          </dt>
          <dd className="mt-1 font-medium text-[#111827] break-all">
            {student.classroomId}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Data de cadastro
          </dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {formatStudentDate(student.createdAt)}
          </dd>
        </div>

        <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] sm:col-span-2">
          <dt className="text-xs font-semibold text-[#6B7280]">
            Última atualização
          </dt>
          <dd className="mt-1 font-medium text-[#111827]">
            {formatStudentDate(student.updatedAt)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
