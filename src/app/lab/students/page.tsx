"use client";

import { useEffect, useState } from "react";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";
import type { Student } from "@/types/domain";

type SimulationMode = "normal" | "empty" | "error";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [simulationMode, setSimulationMode] = useState<SimulationMode>("normal");
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;

    const loadStudents = async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (simulationMode === "error") {
          await new Promise<void>((resolve) => {
            setTimeout(resolve, 650);
          });
          throw new Error(
            "Falha simulada ao consultar a camada de dados de estudantes."
          );
        }

        const data = await listStudents();

        if (!cancelled) {
          setStudents(simulationMode === "empty" ? [] : data);
          setIsLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar a lista de estudantes."
          );
          setStudents([]);
          setIsLoading(false);
        }
      }
    };

    void loadStudents();

    return () => {
      cancelled = true;
    };
  }, [simulationMode, reloadCount]);

  // Métricas derivadas diretamente no render (nunca armazenadas em useState)
  const totalStudents = students.length;
  const tier1Count = students.filter((s) => s.mtssTier === "tier1").length;
  const tier2Count = students.filter((s) => s.mtssTier === "tier2").length;
  const tier3Count = students.filter((s) => s.mtssTier === "tier3").length;

  const handleRetry = () => {
    setSimulationMode("normal");
    setReloadCount((prev) => prev + 1);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho da Página + Controles de Verificação dos 4 Estados */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Estudantes Acompanhados (MTSS)
          </h2>
          <p className="text-[13px] text-[#6B7280] mt-1">
            Cruzamento multidimensional: status escolar, níveis MTSS, frequência e entregas de tarefas.
          </p>
        </div>

        <div
          aria-label="Controles de simulação de estados da interface"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              setSimulationMode("normal");
              setReloadCount((prev) => prev + 1);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
              simulationMode === "normal"
                ? "bg-[#2F9E41] text-white border-[#2F9E41]"
                : "bg-white text-[#374151] border-[#D1D5DB] hover:border-[#2F9E41] hover:text-[#1E6B2B]"
            }`}
          >
            Dados Normais
          </button>
          <button
            type="button"
            onClick={() => setSimulationMode("empty")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
              simulationMode === "empty"
                ? "bg-[#2F9E41] text-white border-[#2F9E41]"
                : "bg-white text-[#374151] border-[#D1D5DB] hover:border-[#2F9E41] hover:text-[#1E6B2B]"
            }`}
          >
            Simular Vazio
          </button>
          <button
            type="button"
            onClick={() => setSimulationMode("error")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
              simulationMode === "error"
                ? "bg-[#CD191E] text-white border-[#CD191E]"
                : "bg-white text-[#374151] border-[#D1D5DB] hover:border-[#CD191E] hover:text-[#CD191E]"
            }`}
          >
            Simular Erro
          </button>
        </div>
      </div>

      {/* Grade de KPIs (estilo metrics-grid do protótipo IFNMG) */}
      <section
        aria-label="Resumo quantitativo MTSS"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#6B7280] mb-1.5">
            Estudantes Carregados
          </p>
          <p className="text-2xl font-bold text-[#111827] leading-none mb-1.5">
            {totalStudents}
          </p>
          <p className="text-[11px] text-[#2F9E41] font-medium">
            Base mock validada (LGPD)
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#6B7280] mb-1.5">
            Nível 1 (Universal)
          </p>
          <p className="text-2xl font-bold text-[#111827] leading-none mb-1.5">
            {tier1Count}
          </p>
          <p className="text-[11px] text-[#6B7280]">
            Acompanhamento preventivo
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#6B7280] mb-1.5">
            Nível 2 (Apoio Focal)
          </p>
          <p className="text-2xl font-bold text-[#111827] leading-none mb-1.5">
            {tier2Count}
          </p>
          <p className="text-[11px] text-[#D97706] font-medium">
            Monitoramento direcionado
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] border-l-4 border-l-[#CD191E] rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold text-[#6B7280] mb-1.5">
            Nível 3 (Intensivo)
          </p>
          <p className="text-2xl font-bold text-[#111827] leading-none mb-1.5">
            {tier3Count}
          </p>
          <p className="text-[11px] text-[#CD191E] font-medium">
            Requer intervenção imediata
          </p>
        </div>
      </section>

      {/* Estado 1: Carregamento */}
      {isLoading && (
        <section
          role="status"
          aria-live="polite"
          className="space-y-4"
        >
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-center gap-3 text-sm font-medium text-[#374151]">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full border-2 border-[#2F9E41] border-t-transparent animate-spin"
            />
            <span>Carregando lista de estudantes...</span>
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          >
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-white border border-[#E5E7EB] rounded-xl p-4 animate-pulse space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5E7EB]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 bg-[#E5E7EB] rounded w-2/3" />
                    <div className="h-2.5 bg-[#F3F4F6] rounded w-1/2" />
                  </div>
                </div>
                <div className="h-2.5 bg-[#F3F4F6] rounded w-full" />
                <div className="h-2.5 bg-[#F3F4F6] rounded w-5/6" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Estado 2: Erro */}
      {!isLoading && error !== null && (
        <section
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-6 text-[#991B1B] space-y-3"
        >
          <h3 className="text-base font-bold text-[#CD191E]">
            Erro ao carregar estudantes
          </h3>
          <p className="text-sm text-[#7F1D1D]">{error}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#CD191E] text-white text-xs font-bold hover:opacity-90 transition-opacity"
          >
            Tentar novamente
          </button>
        </section>
      )}

      {/* Estado 3: Vazio */}
      {!isLoading && error === null && students.length === 0 && (
        <section
          role="status"
          aria-live="polite"
          className="bg-white border border-dashed border-[#D1D5DB] rounded-xl p-10 text-center space-y-3"
        >
          <h3 className="text-base font-bold text-[#111827]">
            Nenhum estudante encontrado
          </h3>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto">
            Não há estudantes cadastrados para os critérios atuais. Você pode recarregar os dados fictícios para visualizar a listagem.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2F9E41] text-white text-xs font-bold hover:bg-[#1E6B2B] transition-colors"
          >
            Carregar estudantes mock
          </button>
        </section>
      )}

      {/* Estado 4: Sucesso */}
      {!isLoading && error === null && students.length > 0 && (
        <section aria-label="Lista de estudantes">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {students.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
