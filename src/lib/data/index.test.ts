import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Database } from "@/types/database.types";

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

const orderMock = vi.fn();
const maybeSingleMock = vi.fn();
const eqMock = vi.fn(() => ({ maybeSingle: maybeSingleMock }));
const selectMock = vi.fn(() => ({
  order: orderMock,
  eq: eqMock,
}));
const fromMock = vi.fn(() => ({
  select: selectMock,
}));
const createClientMock = vi.fn(async () => ({
  from: fromMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: () => createClientMock(),
}));

import { getStudent, listStudents } from "./index";

const SAMPLE_ROW: StudentRow = {
  id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c01",
  classroom_id: "d4e5f6a7-b8c9-4d0e-9f1a-2b3c4d5e6f01",
  name: "Lucas Mendes Silva",
  registration: "2026.1.09B.01",
  status: "active",
  mtss_tier: "tier2",
  attendance_rate: 96,
  task_completion_rate: 94,
  created_at: "2026-02-10T08:30:00.000Z",
  updated_at: "2026-10-25T14:10:00.000Z",
};

describe("Camada de dados de estudantes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("listStudents consulta public.students ordenado por nome e mapeia para o dominio", async () => {
    orderMock.mockResolvedValueOnce({ data: [SAMPLE_ROW], error: null });

    const students = await listStudents();

    expect(createClientMock).toHaveBeenCalledTimes(1);
    expect(fromMock).toHaveBeenCalledWith("students");
    expect(selectMock).toHaveBeenCalledWith("*");
    expect(orderMock).toHaveBeenCalledWith("name", { ascending: true });
    expect(students).toEqual([
      {
        id: SAMPLE_ROW.id,
        classroomId: SAMPLE_ROW.classroom_id,
        name: SAMPLE_ROW.name,
        registration: SAMPLE_ROW.registration,
        status: "active",
        mtssTier: "tier2",
        attendanceRate: 96,
        taskCompletionRate: 94,
        createdAt: SAMPLE_ROW.created_at,
        updatedAt: SAMPLE_ROW.updated_at,
      },
    ]);
  });

  it("listStudents lanca erro quando a consulta falha", async () => {
    orderMock.mockResolvedValueOnce({
      data: null,
      error: { message: "connection refused" },
    });

    await expect(listStudents()).rejects.toThrow(/connection refused/i);
  });

  it("getStudent busca por id e retorna o estudante mapeado", async () => {
    maybeSingleMock.mockResolvedValueOnce({ data: SAMPLE_ROW, error: null });

    const student = await getStudent(SAMPLE_ROW.id);

    expect(fromMock).toHaveBeenCalledWith("students");
    expect(eqMock).toHaveBeenCalledWith("id", SAMPLE_ROW.id);
    expect(maybeSingleMock).toHaveBeenCalledTimes(1);
    expect(student).toEqual({
      id: SAMPLE_ROW.id,
      classroomId: SAMPLE_ROW.classroom_id,
      name: SAMPLE_ROW.name,
      registration: SAMPLE_ROW.registration,
      status: "active",
      mtssTier: "tier2",
      attendanceRate: 96,
      taskCompletionRate: 94,
      createdAt: SAMPLE_ROW.created_at,
      updatedAt: SAMPLE_ROW.updated_at,
    });
  });

  it("getStudent retorna null quando o registro nao existe", async () => {
    maybeSingleMock.mockResolvedValueOnce({ data: null, error: null });

    const student = await getStudent("00000000-0000-0000-0000-000000000000");

    expect(student).toBeNull();
  });

  it("getStudent retorna null quando o identificador possui sintaxe invalida", async () => {
    maybeSingleMock.mockResolvedValueOnce({
      data: null,
      error: {
        code: "22P02",
        message: 'invalid input syntax for type uuid: "inexistente"',
      },
    });

    const student = await getStudent("inexistente");

    expect(student).toBeNull();
  });

  it("getStudent lanca erro quando a consulta falha", async () => {
    maybeSingleMock.mockResolvedValueOnce({
      data: null,
      error: { message: "database timeout" },
    });

    await expect(getStudent(SAMPLE_ROW.id)).rejects.toThrow(
      /database timeout/i
    );
  });
});
