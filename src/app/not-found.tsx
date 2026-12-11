import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white border border-[#E5E7EB] rounded-xl p-8 max-w-xl mx-auto text-center space-y-4">
      <p className="text-xs font-bold uppercase tracking-wider text-[#CD191E]">
        Erro 404
      </p>
      <h1 className="text-2xl font-bold text-[#111827]">
        Página não encontrada
      </h1>
      <p className="text-sm text-[#4B5563]">
        O endereço solicitado não existe ou o registro procurado não foi localizado no sistema.
      </p>
      <div className="pt-2">
        <Link
          href="/students"
          className="inline-flex items-center px-4 py-2.5 rounded-lg bg-[#2F9E41] text-white text-sm font-bold hover:bg-[#1E6B2B] transition-colors"
        >
          Voltar para estudantes
        </Link>
      </div>
    </section>
  );
}
