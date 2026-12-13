"use client";

import { Button } from "@/components/ui/button";

type StudentsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function StudentsError({ reset }: StudentsErrorProps) {
  return (
    <section
      role="alert"
      className="bg-alert-bg border border-alert-border rounded-xl p-6 text-alert-text space-y-3"
    >
      <h2 className="text-base font-bold text-alert">
        Não foi possível carregar os dados dos estudantes
      </h2>
      <p className="text-sm text-alert-text">
        Ocorreu uma falha inesperada durante a consulta. Tente novamente em instantes.
      </p>
      <Button variant="danger" size="sm" onClick={reset}>
        Tentar novamente
      </Button>
    </section>
  );
}
