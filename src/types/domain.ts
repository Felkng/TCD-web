// ============================================================================
// CONTRATO DE SERVER ACTIONS
// ============================================================================

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

// ============================================================================
// ENUMERAÇÕES DO DOMÍNIO (UNIÕES DE LITERAIS)
// ============================================================================

export type StudentStatus = "active" | "inactive" | "transferred";

export type MtssTier = "tier1" | "tier2" | "tier3";

export type Shift = "morning" | "afternoon" | "evening";

export type StaffRole = "teacher" | "coordinator";

export type PeriodStatus = "open" | "closed";

export type AttitudeScore = 1 | 2 | 3 | 4 | 5;

export type EvaluationNature = "formative" | "attention" | "neutral";

export type SelfAssessmentStatus = "requested" | "submitted";

export type SelfAssessmentLevel = 1 | 2 | 3 | 4;

export type MediationStatus =
  | "open"
  | "in_review"
  | "approved"
  | "scheduled"
  | "closed";

export type ResolutionType = "rectify_record" | "schedule_meeting";

export type InterventionScope = "student" | "classroom";

export type InterventionStatus = "planned" | "active" | "completed";

// ============================================================================
// ENTIDADES DO DOMÍNIO (ESPELHO DO UML E DO DER POSTGRESQL)
// ============================================================================

export type Classroom = {
  id: string;
  name: string;
  educationLevel: string;
  room: string;
  year: number;
  shift: Shift;
  createdAt: string;
  updatedAt: string;
};

export type Teacher = {
  id: string;
  name: string;
  email: string;
  subject: string;
  role: StaffRole;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ClassroomTeacher = {
  id: string;
  classroomId: string;
  teacherId: string;
  createdAt: string;
};

export type Student = {
  id: string;
  classroomId: string;
  name: string;
  registration: string;
  status: StudentStatus;
  mtssTier: MtssTier;
  attendanceRate: number;
  taskCompletionRate: number;
  createdAt: string;
  updatedAt: string;
};

export type Guardian = {
  id: string;
  name: string;
  email: string;
  phone: string;
  relationship: string;
  createdAt: string;
  updatedAt: string;
};

export type StudentGuardian = {
  id: string;
  studentId: string;
  guardianId: string;
  createdAt: string;
};

export type AcademicPeriod = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: PeriodStatus;
  createdAt: string;
  updatedAt: string;
};

export type AttitudeCategory = {
  id: string;
  name: string;
  description: string;
  bnccCode: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type EvidenceChip = {
  id: string;
  categoryId: string;
  label: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AttitudeEvaluation = {
  id: string;
  studentId: string;
  teacherId: string;
  categoryId: string;
  periodId: string;
  score: AttitudeScore;
  nature: EvaluationNature;
  evaluatedAt: string;
  observation: string | null;
  attachmentUrl: string | null;
  rectified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type EvaluationEvidenceChip = {
  id: string;
  evaluationId: string;
  chipId: string;
  createdAt: string;
};

export type SelfAssessment = {
  id: string;
  studentId: string;
  periodId: string;
  status: SelfAssessmentStatus;
  reflectionText: string | null;
  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SelfAssessmentResponse = {
  id: string;
  selfAssessmentId: string;
  categoryId: string;
  questionText: string;
  rating: SelfAssessmentLevel;
  createdAt: string;
};

export type MediationProtocol = {
  id: string;
  studentId: string;
  guardianId: string | null;
  evaluationId: string | null;
  coordinatorId: string | null;
  protocolCode: string;
  reasonType: string;
  justification: string;
  attachmentUrl: string | null;
  status: MediationStatus;
  slaDueAt: string;
  resolutionType: ResolutionType | null;
  officialOpinion: string | null;
  resolvedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PedagogicalIntervention = {
  id: string;
  studentId: string | null;
  classroomId: string | null;
  categoryId: string | null;
  periodId: string;
  coordinatorId: string;
  scope: InterventionScope;
  interventionType: string;
  goalsPlan: string;
  reviewDate: string;
  status: InterventionStatus;
  createdAt: string;
  updatedAt: string;
};
