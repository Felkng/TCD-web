import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="bg-white border border-[#E5E7EB] border-l-4 border-l-[#2F9E41] rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#F0FDF4] text-[#1E6B2B] border border-[#86EFAC] mb-3">
          Marco de Produção • Modelo de Domínio e Interface Mock
        </span>
        <h2 className="text-2xl font-bold text-[#111827] mb-2">
          IFNMG • AvaliaAtitude
        </h2>
        <p className="text-sm text-[#4B5563] max-w-2xl leading-relaxed mb-5">
          Sistema de avaliação atitudinal e socioemocional com abordagem formativa alinhada à BNCC, acompanhamento preventivo multinível (MTSS), autoavaliação guiada e central de mediação com famílias.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/lab/students"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2F9E41] text-white text-sm font-bold hover:bg-[#1E6B2B] transition-colors"
          >
            Abrir Listagem de Estudantes (/lab/students)
          </Link>
          <a
            href="/uml.png"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-4 py-2.5 rounded-lg bg-white border border-[#D1D5DB] text-[#374151] text-sm font-semibold hover:border-[#2F9E41] hover:text-[#1E6B2B] transition-colors"
          >
            Ver Diagrama de Classes (UML)
          </a>
          <a
            href="/der.png"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-4 py-2.5 rounded-lg bg-white border border-[#D1D5DB] text-[#374151] text-sm font-semibold hover:border-[#2F9E41] hover:text-[#1E6B2B] transition-colors"
          >
            Ver Diagrama ER (PostgreSQL)
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="text-sm font-bold text-[#111827] mb-1.5">
            1. Modelagem Conceitual &amp; DER
          </h3>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Entidades organizadas em torno de <strong>Student</strong>, traduzidas para PostgreSQL com UUIDs, timestamps com fuso horário e chaves de integridade.
          </p>
        </article>

        <article className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="text-sm font-bold text-[#111827] mb-1.5">
            2. Tipagem Estrita &amp; Camada Mock
          </h3>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Fonte única de verdade em <code>src/types/domain.ts</code> com uniões de literais, <code>ActionResult&lt;T&gt;</code>, 15 estudantes fictícios imutáveis e latência simulada.
          </p>
        </article>

        <article className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="text-sm font-bold text-[#111827] mb-1.5">
            3. Interface Semântica &amp; 4 Estados
          </h3>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Componente <code>StudentCard</code> puro e página <code>StudentsPage</code> tratando carregamento, erro, estado vazio e sucesso com acessibilidade.
          </p>
        </article>
      </section>
    </div>
  );
}
