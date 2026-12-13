import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import type { MtssTier, Student, StudentStatus } from "@/types/domain";

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

function mapStudentRowToDomain(row: StudentRow): Student {
  return {
    id: row.id,
    classroomId: row.classroom_id,
    name: row.name,
    registration: row.registration,
    status: row.status as StudentStatus,
    mtssTier: row.mtss_tier as MtssTier,
    attendanceRate: Number(row.attendance_rate),
    taskCompletionRate: Number(row.task_completion_rate),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listStudents(): Promise<Student[]> {
  const client = await createClient();
  const { data, error } = await client
    .from("students")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to list students: ${error.message}`);
  }

  return (data ?? []).map(mapStudentRowToDomain);
}

export async function getStudent(id: string): Promise<Student | null> {
  const client = await createClient();
  const { data, error } = await client
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    if (error.code === "22P02") {
      return null;
    }

    throw new Error(`Failed to fetch student ${id}: ${error.message}`);
  }

  return data ? mapStudentRowToDomain(data) : null;
}
