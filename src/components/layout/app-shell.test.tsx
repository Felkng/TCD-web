import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "./app-shell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/students",
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
    className?: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("AppShell", () => {
  it("renderiza a marca completa do IFNMG sem cortes no cabeçalho e na barra lateral", () => {
    const { container } = render(
      <AppShell>
        <div>Conteúdo principal</div>
      </AppShell>
    );

    expect(screen.getByText("Conteúdo principal")).toBeInTheDocument();

    const logos = Array.from(container.querySelectorAll('svg[viewBox="0 0 50 66"]'));
    expect(logos).toHaveLength(2);

    for (const logo of logos) {
      expect(logo).toHaveAttribute("preserveAspectRatio", "xMidYMid meet");
      expect(logo).toHaveClass("shrink-0");
      expect(logo.querySelectorAll("circle")).toHaveLength(1);
      expect(logo.querySelectorAll("rect")).toHaveLength(9);
    }
  });
});
