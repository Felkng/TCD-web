import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button, buttonVariants } from "./button";

describe("Button", () => {
  it("renderiza com variante primary e tamanho md por padrão", () => {
    render(<Button>Salvar registro</Button>);

    const button = screen.getByRole("button", { name: "Salvar registro" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("focus-visible:ring-2");
  });

  it("aplica variantes e tamanhos tipados corretamente", () => {
    render(
      <Button variant="danger" size="sm">
        Excluir
      </Button>
    );

    const button = screen.getByRole("button", { name: "Excluir" });
    expect(button.className).toContain("bg-alert");
    expect(button.className).toContain("text-xs");
  });

  it("permite sobrescrever type e propaga eventos de clique", () => {
    const onClick = vi.fn();
    render(
      <Button type="submit" variant="secondary" size="lg" onClick={onClick}>
        Enviar
      </Button>
    );

    const button = screen.getByRole("button", { name: "Enviar" });
    expect(button).toHaveAttribute("type", "submit");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("exporta buttonVariants para reutilização em links", () => {
    const classes = buttonVariants({ variant: "secondary", size: "sm" });
    expect(classes).toContain("border-line-strong");
    expect(classes).toContain("text-xs");
  });
});
