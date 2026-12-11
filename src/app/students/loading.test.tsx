import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StudentsLoading from "./loading";

describe("StudentsLoading", () => {
  it("renderiza indicador de carregamento acessivel", () => {
    render(<StudentsLoading />);

    const statusRegion = screen.getByRole("status");
    expect(statusRegion).toBeInTheDocument();
    expect(screen.getByText(/carregando estudantes/i)).toBeInTheDocument();
  });
});
