import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound from "./not-found";

describe("NotFound", () => {
  it("exibe mensagem personalizada de pagina nao encontrada e link para /students", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", { name: /página não encontrada/i })
    ).toBeInTheDocument();

    const backLink = screen.getByRole("link", {
      name: /voltar para estudantes/i,
    });
    expect(backLink).toHaveAttribute("href", "/students");
  });
});
