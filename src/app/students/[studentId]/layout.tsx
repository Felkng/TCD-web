import Link from "next/link";
import type { ReactNode } from "react";

type StudentDetailLayoutProps = {
  children: ReactNode;
};

export default function StudentDetailLayout({
  children,
}: StudentDetailLayoutProps) {
  return (
    <div className="space-y-4">
      <div>
        <Link
          href="/students"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#D1D5DB] text-xs font-semibold text-[#374151] hover:border-[#2F9E41] hover:text-[#1E6B2B] transition-colors"
        >
          Voltar para a listagem
        </Link>
      </div>
      <div>{children}</div>
    </div>
  );
}
