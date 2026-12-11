import type { ReactNode } from "react";

type StudentsLayoutProps = {
  children: ReactNode;
};

export default function StudentsLayout({ children }: StudentsLayoutProps) {
  return (
    <section className="space-y-6">
      <header className="border-b border-[#E5E7EB] pb-4">
        <h1 className="text-2xl font-bold text-[#111827]">Estudantes</h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Acompanhamento formativo e consulta dos registros individuais.
        </p>
      </header>
      <div>{children}</div>
    </section>
  );
}
