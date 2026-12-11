import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StudentDetailLayout from "./layout";

describe("StudentDetailLayout", () => {
  it("exibe link de retorno para a listagem e renderiza os filhos", () => {
    render(
      <StudentDetailLayout>
        <div>Detalhes do estudante</div>
      </StudentDetailLayout>
    );

    const backLink = screen.getByRole("link", { name: /voltar/i });
    expect(backLink).toHaveAttribute("href", "/students");
    expect(screen.getByText("Detalhes do estudante")).toBeInTheDocument();
  });
});
