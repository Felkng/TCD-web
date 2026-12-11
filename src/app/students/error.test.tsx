import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import StudentsError from "./error";

describe("StudentsError", () => {
  it("exibe alerta de erro e aciona reset ao clicar em tentar novamente", () => {
    const resetMock = vi.fn();
    const error = new Error("Falha ao consultar estudantes.");

    render(<StudentsError error={error} reset={resetMock} />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(
      screen.getByText(/não foi possível carregar os dados dos estudantes/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /tentar novamente/i }));
    expect(resetMock).toHaveBeenCalledTimes(1);
  });
});
