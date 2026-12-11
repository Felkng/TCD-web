import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Student } from "@/types/domain";

const listStudentsMock = vi.fn<() => Promise<Student[]>>();

vi.mock("@/lib/data", () => ({
  listStudents: () => listStudentsMock(),
}));

import StudentsPage from "./page";

const SAMPLE_STUDENTS: Student[] = [
  {
    id: "student-1",
    classroomId: "classroom-1",
    name: "Lucas Mendes Silva",
    registration: "2026.1.09B.01",
    status: "active",
    mtssTier: "tier2",
    attendanceRate: 96,
    taskCompletionRate: 94,
    createdAt: "2026-02-10T08:30:00.000Z",
    updatedAt: "2026-10-25T14:10:00.000Z",
  },
  {
    id: "student-2",
    classroomId: "classroom-1",
    name: "Rafael Nascimento Dias",
    registration: "2026.1.09A.04",
    status: "inactive",
    mtssTier: "tier3",
    attendanceRate: 68,
    taskCompletionRate: 61.5,
    createdAt: "2026-02-11T09:25:00.000Z",
    updatedAt: "2026-09-18T17:00:00.000Z",
  },
];

describe("StudentsPage", () => {
  it("exibe somente matricula, estado da matricula e nome clicavel para o detalhe", async () => {
    listStudentsMock.mockResolvedValueOnce(SAMPLE_STUDENTS);

    const ui = await StudentsPage();
    render(ui);

    const firstLink = screen.getByRole("link", {
      name: /Lucas Mendes Silva/i,
    });
    expect(firstLink).toHaveAttribute("href", "/students/student-1");
    expect(screen.getByText("2026.1.09B.01")).toBeInTheDocument();
    expect(screen.getByText("Ativo")).toBeInTheDocument();

    const secondLink = screen.getByRole("link", {
      name: /Rafael Nascimento Dias/i,
    });
    expect(secondLink).toHaveAttribute("href", "/students/student-2");
    expect(screen.getByText("2026.1.09A.04")).toBeInTheDocument();
    expect(screen.getByText("Inativo")).toBeInTheDocument();

    expect(screen.queryByText(/96\.0%/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Nível 2/i)).not.toBeInTheDocument();
  });

  it("exibe estado vazio quando nao ha estudantes cadastrados", async () => {
    listStudentsMock.mockResolvedValueOnce([]);

    const ui = await StudentsPage();
    render(ui);

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(
      screen.getByText(/nenhum estudante encontrado/i)
    ).toBeInTheDocument();
  });
});
