import type { Student } from "@/types/domain";
import { MOCK_STUDENTS } from "./students";

const DEFAULT_DELAY_MS = 700;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function listStudents(): Promise<Student[]> {
  await delay(DEFAULT_DELAY_MS);
  return MOCK_STUDENTS.map((student) => ({ ...student }));
}

export async function getStudent(id: string): Promise<Student | null> {
  await delay(DEFAULT_DELAY_MS);
  const found = MOCK_STUDENTS.find((student) => student.id === id);
  return found ? { ...found } : null;
}
