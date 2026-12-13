import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle, THEME_STORAGE_KEY } from "./theme-toggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    window.localStorage.clear();
  });

  it("inicia no tema claro quando não há classe dark no documento", () => {
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: "Ativar tema escuro" });
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("alterna para tema escuro, aplica classe dark e persiste no armazenamento local", () => {
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: "Ativar tema escuro" });
    fireEvent.click(button);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Ativar tema claro" })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("alterna de volta para o tema claro quando iniciado em modo escuro", () => {
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: "Ativar tema claro" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(button);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
