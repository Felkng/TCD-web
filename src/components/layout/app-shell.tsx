"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils/cn";

type AppShellProps = {
  children: ReactNode;
};

function IfnmgLogo({
  width = 28,
  height = 37,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 50 66"
      width={width}
      height={height}
      preserveAspectRatio="xMidYMid meet"
      className={cn("block shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="7" className="fill-alert" />
      <rect x="18" y="2" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="34" y="2" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="2" y="18" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="18" y="18" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="2" y="34" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="18" y="34" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="34" y="34" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="2" y="50" width="14" height="14" rx="2.5" className="fill-primary" />
      <rect x="18" y="50" width="14" height="14" rx="2.5" className="fill-primary" />
    </svg>
  );
}

const UPCOMING_MODULES = [
  "Clima Escolar (BNCC)",
  "Prontuário Atitudinal",
  "Mediação com Famílias",
] as const;

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const isStudentsRoute = pathname?.startsWith("/students") ?? false;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-canvas text-ink-primary">
      <header className="lg:hidden bg-surface border-b border-line px-4 py-3 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-20">
        <Link
          href="/students"
          className="flex items-center gap-2.5 min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <IfnmgLogo width={24} height={32} />
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink-primary leading-tight truncate">
              IFNMG <span className="text-primary">AvaliaAtitude</span>
            </p>
            <p className="text-xs text-ink-muted font-medium leading-tight truncate">
              Acompanhamento Formativo
            </p>
          </div>
        </Link>

        <nav aria-label="Navegação móvel" className="flex items-center gap-2">
          <Link
            href="/students"
            className={cn(
              "px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
              isStudentsRoute
                ? "bg-primary-light text-primary-text border border-primary-border"
                : "text-ink-secondary hover:bg-subtle"
            )}
          >
            Estudantes
          </Link>
          <ThemeToggle className="px-2.5 py-1.5" />
        </nav>
      </header>

      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-surface border-r border-line min-h-screen sticky top-0 h-screen">
        <div className="h-16 px-4 flex items-center gap-3 border-b border-line shrink-0">
          <IfnmgLogo width={28} height={37} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-ink-primary tracking-tight leading-tight truncate">
              IFNMG <span className="text-primary">AvaliaAtitude</span>
            </p>
            <p className="text-xs text-ink-muted font-medium leading-tight truncate">
              Gestão e Coordenação Pedagógica
            </p>
          </div>
        </div>

        <nav
          aria-label="Navegação principal"
          className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-ink-subtle px-3 pt-1 pb-1.5">
            Módulos Disponíveis
          </p>

          <Link
            href="/students"
            className={cn(
              "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
              isStudentsRoute
                ? "bg-primary-light text-primary-text font-bold"
                : "text-ink-secondary font-semibold hover:bg-subtle hover:text-ink-primary"
            )}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span>Estudantes</span>
          </Link>

          <p className="text-xs font-bold uppercase tracking-wider text-ink-subtle px-3 pt-5 pb-1.5">
            Próximas Etapas
          </p>

          {UPCOMING_MODULES.map((moduleName) => (
            <div
              key={moduleName}
              aria-disabled="true"
              className="flex items-center justify-between px-3.5 py-2 rounded-lg text-sm font-medium text-ink-subtle cursor-not-allowed"
            >
              <span className="truncate">{moduleName}</span>
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-subtle text-ink-muted shrink-0">
                Em breve
              </span>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-line flex items-center gap-3 bg-surface">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-primary-light border border-primary-border text-primary-text flex items-center justify-center font-bold text-xs shrink-0"
          >
            CP
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink-primary truncate">
              Profª. Cristina Prado
            </p>
            <p className="text-xs text-ink-muted truncate">
              Coordenação Pedagógica
            </p>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="hidden lg:flex h-16 bg-surface border-b border-line px-8 items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-primary-text bg-primary-light border border-primary-border px-3 py-1.5 rounded-md">
              Acompanhamento Formativo de Estudantes
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-subtle border border-line-strong px-3 py-1.5 rounded-md text-xs font-semibold text-ink-secondary">
              2º Bimestre Letivo (Em Aberto)
            </span>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
