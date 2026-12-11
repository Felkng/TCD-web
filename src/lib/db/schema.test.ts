import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MOCK_STUDENTS } from "@/lib/data/students";

const ROOT_DIR = process.cwd();
const MIGRATIONS_DIR = join(ROOT_DIR, "supabase", "migrations");
const SEED_PATH = join(ROOT_DIR, "supabase", "seed.sql");

function readInitialMigration(): string {
  expect(existsSync(MIGRATIONS_DIR)).toBe(true);
  const files = readdirSync(MIGRATIONS_DIR).filter((file) =>
    file.endsWith("_initial_schema.sql")
  );
  expect(files.length).toBeGreaterThanOrEqual(1);
  return readFileSync(join(MIGRATIONS_DIR, files[0]), "utf-8");
}

describe("Esquema inicial e carga de dados de students", () => {
  it("habilita pgcrypto e cria a tabela students com colunas e restricoes obrigatorias", () => {
    const sql = readInitialMigration();

    expect(sql).toMatch(/CREATE\s+EXTENSION\s+IF\s+NOT\s+EXISTS\s+pgcrypto/i);
    expect(sql).toMatch(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?public\.students/i);
    expect(sql).toMatch(/id\s+UUID\s+PRIMARY\s+KEY\s+DEFAULT\s+gen_random_uuid\(\)/i);
    expect(sql).toMatch(/classroom_id\s+UUID\s+NOT\s+NULL/i);
    expect(sql).toMatch(/name\s+TEXT\s+NOT\s+NULL\s+CHECK/i);
    expect(sql).toMatch(/registration\s+TEXT\s+NOT\s+NULL\s+UNIQUE/i);
    expect(sql).toMatch(
      /status\s+TEXT\s+NOT\s+NULL\s+CHECK\s*\(\s*status\s+IN\s*\(\s*'active'\s*,\s*'inactive'\s*,\s*'transferred'\s*\)\s*\)/i
    );
    expect(sql).toMatch(
      /mtss_tier\s+TEXT\s+NOT\s+NULL\s+CHECK\s*\(\s*mtss_tier\s+IN\s*\(\s*'tier1'\s*,\s*'tier2'\s*,\s*'tier3'\s*\)\s*\)/i
    );
    expect(sql).toMatch(/attendance_rate\s+NUMERIC\(5\s*,\s*2\)\s+NOT\s+NULL\s+CHECK/i);
    expect(sql).toMatch(/task_completion_rate\s+NUMERIC\(5\s*,\s*2\)\s+NOT\s+NULL\s+CHECK/i);
    expect(sql).toMatch(/created_at\s+TIMESTAMPTZ\s+NOT\s+NULL\s+DEFAULT\s+now\(\)/i);
    expect(sql).toMatch(/updated_at\s+TIMESTAMPTZ\s+NOT\s+NULL\s+DEFAULT\s+now\(\)/i);
    expect(sql).not.toMatch(/ENABLE\s+ROW\s+LEVEL\s+SECURITY/i);
  });

  it("popula o seed.sql com todos os 15 estudantes ficticios e cobre os tres status", () => {
    expect(existsSync(SEED_PATH)).toBe(true);
    const seedSql = readFileSync(SEED_PATH, "utf-8");

    expect(MOCK_STUDENTS).toHaveLength(15);
    expect(seedSql).toMatch(/INSERT\s+INTO\s+public\.students/i);

    for (const student of MOCK_STUDENTS) {
      expect(seedSql).toContain(student.id);
      expect(seedSql).toContain(student.registration);
      expect(seedSql).toContain(student.name);
    }

    expect(seedSql).toContain("'active'");
    expect(seedSql).toContain("'inactive'");
    expect(seedSql).toContain("'transferred'");
  });
});
