import { describe, expect, it, vi } from "vitest";

const redirectMock = vi.fn();

vi.mock("next/navigation", () => ({
  redirect: (url: string) => redirectMock(url),
}));

import HomePage from "./page";

describe("HomePage", () => {
  it("redireciona a raiz para /students", () => {
    HomePage();
    expect(redirectMock).toHaveBeenCalledWith("/students");
  });
});
