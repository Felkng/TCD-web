import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("combina classes válidas separadas por espaço", () => {
    expect(cn("px-4", "py-2", "rounded-lg")).toBe("px-4 py-2 rounded-lg");
  });

  it("ignora valores falsy como undefined, null e false", () => {
    expect(cn("px-4", undefined, null, false, "text-sm")).toBe("px-4 text-sm");
  });

  it("aceita arrays aninhados de classes", () => {
    expect(cn("flex", ["items-center", false && "hidden"], "gap-2")).toBe(
      "flex items-center gap-2"
    );
  });
});
