"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
};

function IfnmgLogo({ width = 30, height = 36 }: { width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 50 60" width={width} height={height} aria-hidden="true">
      <circle cx="9" cy="9" r="8" fill="#CD191E" />
      <rect x="20" y="1" width="13" height="15" rx="3" fill="#2F9E41" />
      <rect x="35" y="1" width="13" height="15" rx="3" fill="#2F9E41" />
      <rect x="2" y="18" width="14" height="15" rx="3" fill="#2F9E41" />
      <rect x="18" y="18" width="14" height="15" rx="3" fill="#2F9E41" />
      <rect x="2" y="35" width="14" height="15" rx="3" fill="#2F9E41" />
      <rect x="18" y="35" width="14" height="15" rx="3" fill="#2F9E41" />
      <rect x="34" y="35" width="14" height="15" rx="3" fill="#2F9E41" />
    </svg>
  );
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const isStudentsRoute = pathname?.startsWith("/students") ?? false;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F9FAFB] text-[#111827]">
      <header className="lg:hidden bg-white border-b border-[#E5E7EB] px-4 py-3 flex items-center justify-between sticky top-0 z-20">
        <Link href="/students" className="flex items-center gap-2.5">
          <IfnmgLogo width={24} height={30} />
          <div>
            <p className="text-sm font-bold text-[#111827] leading-tight">
              IFNMG <span className="text-[#2F9E41]">AvaliaAtitude</span>
            </p>
            <p className="text-[11px] text-[#6B7280] font-medium">
              Acompanhamento Formativo
            </p>
          </div>
        </Link>

        <nav aria-label="Navegação móvel" className="flex items-center gap-2">
          <Link
            href="/students"
            className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              isStudentsRoute
                ? "bg-[#F0FDF4] text-[#1E6B2B] border border-[#86EFAC]"
                : "text-[#4B5563] hover:bg-[#F3F4F6]"
            }`}
          >
            Estudantes
          </Link>
        </nav>
      </header>

      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 bg-white border-r border-[#E5E7EB] min-h-screen sticky top-0 h-screen">
        <div className="h-[72px] px-5 flex items-center gap-3 border-b border-[#E5E7EB]">
          <IfnmgLogo width={30} height={36} />
          <div>
            <p className="text-[15px] font-bold text-[#111827] tracking-[-0.2px] leading-tight">
              IFNMG <span className="text-[#2F9E41]">AvaliaAtitude</span>
            </p>
            <p className="text-[11px] text-[#6B7280] font-medium">
              Gestão e Coordenação Pedagógica
            </p>
          </div>
        </div>

        <nav aria-label="Navegação principal" className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#9CA3AF] px-3 pt-1 pb-1.5">
            Módulos Disponíveis
          </p>

          <Link
            href="/students"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] transition-colors ${
              isStudentsRoute
                ? "bg-[#F0FDF4] text-[#1E6B2B] font-bold"
                : "text-[#4B5563] font-semibold hover:bg-[#F3F4F6] hover:text-[#111827]"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span>Estudantes</span>
          </Link>

          <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#9CA3AF] px-3 pt-5 pb-1.5">
            Próximas Etapas
          </p>

          <div
            aria-disabled="true"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#9CA3AF] cursor-not-allowed"
          >
            <span>Clima Escolar (BNCC)</span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#6B7280]">
              Em breve
            </span>
          </div>

          <div
            aria-disabled="true"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#9CA3AF] cursor-not-allowed"
          >
            <span>Prontuário Atitudinal</span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#6B7280]">
              Em breve
            </span>
          </div>

          <div
            aria-disabled="true"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#9CA3AF] cursor-not-allowed"
          >
            <span>Mediação com Famílias</span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#6B7280]">
              Em breve
            </span>
          </div>
        </nav>

        <div className="p-4 border-t border-[#E5E7EB] flex items-center gap-3 bg-white">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-[#F0FDF4] border border-[#86EFAC] text-[#1E6B2B] flex items-center justify-center font-bold text-xs shrink-0"
          >
            CP
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-[#111827] truncate">
              Profª. Cristina Prado
            </p>
            <p className="text-[11px] text-[#6B7280] truncate">
              Coordenação Pedagógica
            </p>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="hidden lg:flex h-[72px] bg-white border-b border-[#E5E7EB] px-8 items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#1E6B2B] bg-[#F0FDF4] border border-[#86EFAC] px-3 py-1.5 rounded-md">
              Acompanhamento Formativo de Estudantes
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#F3F4F6] border border-[#D1D5DB] px-3 py-1.5 rounded-md text-xs font-semibold text-[#374151]">
              2º Bimestre Letivo (Em Aberto)
            </span>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
