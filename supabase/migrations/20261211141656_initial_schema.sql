CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  classroom_id UUID NOT NULL,
  name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2 AND char_length(name) <= 120),
  registration TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('active', 'inactive', 'transferred')),
  mtss_tier TEXT NOT NULL CHECK (mtss_tier IN ('tier1', 'tier2', 'tier3')),
  attendance_rate NUMERIC(5,2) NOT NULL CHECK (attendance_rate >= 0 AND attendance_rate <= 100),
  task_completion_rate NUMERIC(5,2) NOT NULL CHECK (task_completion_rate >= 0 AND task_completion_rate <= 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_students_status ON public.students (status);
CREATE INDEX idx_students_mtss_tier ON public.students (mtss_tier);
CREATE INDEX idx_students_classroom_id ON public.students (classroom_id);
