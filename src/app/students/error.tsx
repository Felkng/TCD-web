"use client";

type StudentsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function StudentsError({ reset }: StudentsErrorProps) {
  return (
    <section
      role="alert"
      className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-6 text-[#991B1B] space-y-3"
    >
      <h2 className="text-base font-bold text-[#CD191E]">
        Não foi possível carregar os dados dos estudantes
      </h2>
      <p className="text-sm text-[#7F1D1D]">
        Ocorreu uma falha inesperada durante a consulta. Tente novamente em instantes.
      </p>
      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center px-4 py-2 rounded-lg bg-[#CD191E] text-white text-xs font-bold hover:opacity-90 transition-opacity"
      >
        Tentar novamente
      </button>
    </section>
  );
}
