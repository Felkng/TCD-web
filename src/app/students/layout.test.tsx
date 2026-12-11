import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StudentsLayout from "./layout";

describe("StudentsLayout", () => {
  it("renderiza o cabecalho comum da secao e o conteudo filho", () => {
    render(
      <StudentsLayout>
        <p>Conteudo interno da rota</p>
      </StudentsLayout>
    );

    expect(
      screen.getByRole("heading", { name: /estudantes/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Conteudo interno da rota")).toBeInTheDocument();
  });
});
