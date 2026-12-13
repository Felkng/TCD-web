import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-surface border border-line rounded-xl p-8 max-w-xl mx-auto text-center shadow-card space-y-4">
      <p className="text-xs font-bold uppercase tracking-wider text-alert">
        Erro 404
      </p>
      <h1 className="text-2xl font-bold text-ink-primary">
        Página não encontrada
      </h1>
      <p className="text-sm text-ink-secondary">
        O endereço solicitado não existe ou o registro procurado não foi localizado no sistema.
      </p>
      <div className="pt-2">
        <Link
          href="/students"
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          Voltar para estudantes
        </Link>
      </div>
    </section>
  );
}
