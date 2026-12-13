import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "./text-field";

describe("TextField", () => {
  it("associa rótulo ao campo de entrada e exibe texto auxiliar", () => {
    render(
      <TextField
        label="Matrícula"
        placeholder="Digite a matrícula"
        helperText="Informe o código institucional do estudante."
      />
    );

    const input = screen.getByLabelText("Matrícula");
    expect(input).toHaveAttribute("placeholder", "Digite a matrícula");
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    expect(
      screen.getByText("Informe o código institucional do estudante.")
    ).toBeInTheDocument();
  });

  it("exibe mensagem de erro acessível e marca aria-invalid", () => {
    render(
      <TextField
        label="Nome completo"
        error="O nome completo é obrigatório."
        size="lg"
      />
    );

    const input = screen.getByLabelText("Nome completo");
    const errorMessage = screen.getByRole("alert");

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(errorMessage).toHaveTextContent("O nome completo é obrigatório.");
    expect(input.getAttribute("aria-describedby")).toBe(errorMessage.id);
    expect(input.className).toContain("border-alert");
  });
});
