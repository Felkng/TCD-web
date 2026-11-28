import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "IFNMG • AvaliaAtitude — Sistema de Avaliação Atitudinal",
  description:
    "Modelo de Domínio e Interface Mock do Sistema de Avaliação Atitudinal Formativa (BNCC / MTSS).",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
