import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Student } from "@/types/domain";

const getStudentMock = vi.fn<(id: string) => Promise<Student | null>>();
const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("@/lib/data", () => ({
  getStudent: (id: string) => getStudentMock(id),
}));

vi.mock("next/navigation", () => ({
  notFound: () => notFoundMock(),
}));

import StudentDetailPage from "./page";

const SAMPLE_STUDENT: Student = {
  id: "student-1",
  classroomId: "classroom-1",
  name: "Lucas Mendes Silva",
  registration: "2026.1.09B.01",
  status: "active",
  mtssTier: "tier2",
  attendanceRate: 96.0,
  taskCompletionRate: 94.0,
  createdAt: "2026-02-10T08:30:00.000Z",
  updatedAt: "2026-10-25T14:10:00.000Z",
};

describe("StudentDetailPage", () => {
  it("exibe todos os dados do estudante em uma lista de descricao (<dl>)", async () => {
    getStudentMock.mockResolvedValueOnce(SAMPLE_STUDENT);

    const ui = await StudentDetailPage({
      params: Promise.resolve({ studentId: "student-1" }),
    });
    const { container } = render(ui);

    expect(getStudentMock).toHaveBeenCalledWith("student-1");
    expect(container.querySelector("dl")).not.toBeNull();
    expect(screen.getByText("Lucas Mendes Silva")).toBeInTheDocument();
    expect(screen.getByText("2026.1.09B.01")).toBeInTheDocument();
    expect(screen.getByText("Ativo")).toBeInTheDocument();
    expect(screen.getByText("Nível 2 (Apoio Focal)")).toBeInTheDocument();
    expect(screen.getByText("96.0%")).toBeInTheDocument();
    expect(screen.getByText("94.0%")).toBeInTheDocument();
  });

  it("chama notFound quando o estudante nao existe", async () => {
    getStudentMock.mockResolvedValueOnce(null);

    await expect(
      StudentDetailPage({
        params: Promise.resolve({ studentId: "inexistente" }),
      })
    ).rejects.toThrow("NEXT_NOT_FOUND");

    expect(notFoundMock).toHaveBeenCalledTimes(1);
  });
});
