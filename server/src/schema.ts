import { z } from 'zod';

// Enums for user roles and other constants
export const userRoleSchema = z.enum(['ADMIN', 'GURU', 'WALI_KELAS', 'GURU_BK']);
export type UserRole = z.infer<typeof userRoleSchema>;

export const paperSizeSchema = z.enum(['A4', 'A3', 'LETTER', 'LEGAL']);
export type PaperSize = z.infer<typeof paperSizeSchema>;

export const orientationSchema = z.enum(['PORTRAIT', 'LANDSCAPE']);
export type Orientation = z.infer<typeof orientationSchema>;

export const attendanceStatusSchema = z.enum(['HADIR', 'SAKIT', 'IZIN', 'ALPHA']);
export type AttendanceStatus = z.infer<typeof attendanceStatusSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password_hash: z.string(),
  role: userRoleSchema,
  nama: z.string(),
  nip: z.string().nullable(),
  email: z.string().nullable(),
  is_active: z.boolean(),
  last_login: z.coerce.date().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Academic year schema
export const academicYearSchema = z.object({
  id: z.number(),
  nama: z.string(),
  tahun_mulai: z.number().int(),
  tahun_selesai: z.number().int(),
  semester: z.number().int(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type AcademicYear = z.infer<typeof academicYearSchema>;

// Dapodik configuration schema
export const dapodikConfigSchema = z.object({
  id: z.number(),
  endpoint_url: z.string().url(),
  api_key: z.string().nullable(),
  last_sync: z.coerce.date().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type DapodikConfig = z.infer<typeof dapodikConfigSchema>;

// School schema
export const schoolSchema = z.object({
  id: z.number(),
  npsn: z.string(),
  nama: z.string(),
  alamat: z.string().nullable(),
  kota: z.string().nullable(),
  provinsi: z.string().nullable(),
  kode_pos: z.string().nullable(),
  kepala_sekolah: z.string().nullable(),
  created_at: z.coerce.date()
});

export type School = z.infer<typeof schoolSchema>;

// Teacher schema (PTK from Dapodik)
export const teacherSchema = z.object({
  id: z.number(),
  ptk_id: z.string().nullable(),
  nip: z.string().nullable(),
  nama: z.string(),
  jenis_kelamin: z.enum(['L', 'P']).nullable(),
  tempat_lahir: z.string().nullable(),
  tanggal_lahir: z.coerce.date().nullable(),
  alamat: z.string().nullable(),
  no_telepon: z.string().nullable(),
  email: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Teacher = z.infer<typeof teacherSchema>;

// Student schema (Peserta Didik from Dapodik)
export const studentSchema = z.object({
  id: z.number(),
  peserta_didik_id: z.string().nullable(),
  nisn: z.string().nullable(),
  nis: z.string().nullable(),
  nama: z.string(),
  jenis_kelamin: z.enum(['L', 'P']).nullable(),
  tempat_lahir: z.string().nullable(),
  tanggal_lahir: z.coerce.date().nullable(),
  alamat: z.string().nullable(),
  nama_ayah: z.string().nullable(),
  nama_ibu: z.string().nullable(),
  no_telepon: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Student = z.infer<typeof studentSchema>;

// Class schema (Rombongan Belajar from Dapodik)
export const classSchema = z.object({
  id: z.number(),
  rombel_id: z.string().nullable(),
  nama: z.string(),
  tingkat: z.number().int(),
  jurusan: z.string().nullable(),
  wali_kelas_id: z.number().nullable(),
  academic_year_id: z.number(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Class = z.infer<typeof classSchema>;

// Subject schema (Mata Pelajaran from Dapodik)
export const subjectSchema = z.object({
  id: z.number(),
  mapel_id: z.string().nullable(),
  nama: z.string(),
  kode: z.string().nullable(),
  kelompok: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type Subject = z.infer<typeof subjectSchema>;

// Teaching assignment schema (Pembelajaran from Dapodik)
export const teachingAssignmentSchema = z.object({
  id: z.number(),
  pembelajaran_id: z.string().nullable(),
  teacher_id: z.number(),
  class_id: z.number(),
  subject_id: z.number(),
  academic_year_id: z.number(),
  jam_mengajar: z.number().int().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type TeachingAssignment = z.infer<typeof teachingAssignmentSchema>;

// Class enrollment schema
export const classEnrollmentSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  class_id: z.number(),
  academic_year_id: z.number(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type ClassEnrollment = z.infer<typeof classEnrollmentSchema>;

// Extracurricular schema
export const extracurricularSchema = z.object({
  id: z.number(),
  ekstrakurikuler_id: z.string().nullable(),
  nama: z.string(),
  deskripsi: z.string().nullable(),
  pembina_id: z.number().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type Extracurricular = z.infer<typeof extracurricularSchema>;

// Grade schema
export const gradeSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  teaching_assignment_id: z.number(),
  academic_year_id: z.number(),
  pengetahuan: z.number().nullable(),
  keterampilan: z.number().nullable(),
  sikap: z.string().nullable(),
  deskripsi_pengetahuan: z.string().nullable(),
  deskripsi_keterampilan: z.string().nullable(),
  input_by: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Grade = z.infer<typeof gradeSchema>;

// Attendance schema
export const attendanceSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  teaching_assignment_id: z.number().nullable(),
  academic_year_id: z.number(),
  tanggal: z.coerce.date(),
  status: attendanceStatusSchema,
  keterangan: z.string().nullable(),
  input_by: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Attendance = z.infer<typeof attendanceSchema>;

// Attendance summary schema
export const attendanceSummarySchema = z.object({
  id: z.number(),
  student_id: z.number(),
  class_id: z.number(),
  academic_year_id: z.number(),
  total_hadir: z.number().int(),
  total_sakit: z.number().int(),
  total_izin: z.number().int(),
  total_alpha: z.number().int(),
  input_by: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type AttendanceSummary = z.infer<typeof attendanceSummarySchema>;

// Homeroom teacher note schema
export const homeroomNoteSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  class_id: z.number(),
  academic_year_id: z.number(),
  catatan: z.string().nullable(),
  saran: z.string().nullable(),
  input_by: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type HomeroomNote = z.infer<typeof homeroomNoteSchema>;

// Report mapping schema
export const reportMappingSchema = z.object({
  id: z.number(),
  academic_year_id: z.number(),
  nama_kepsek: z.string().nullable(),
  nip_kepsek: z.string().nullable(),
  tempat_sekolah: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ReportMapping = z.infer<typeof reportMappingSchema>;

// Report date schema
export const reportDateSchema = z.object({
  id: z.number(),
  academic_year_id: z.number(),
  tanggal_rapor: z.coerce.date(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ReportDate = z.infer<typeof reportDateSchema>;

// Print settings schema
export const printSettingsSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  paper_size: paperSizeSchema,
  orientation: orientationSchema,
  margin_top: z.number(),
  margin_bottom: z.number(),
  margin_left: z.number(),
  margin_right: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type PrintSettings = z.infer<typeof printSettingsSchema>;

// Backup history schema
export const backupHistorySchema = z.object({
  id: z.number(),
  filename: z.string(),
  file_size: z.number(),
  created_by: z.number(),
  created_at: z.coerce.date()
});

export type BackupHistory = z.infer<typeof backupHistorySchema>;

// Input schemas for authentication
export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string(),
  academic_year_id: z.number()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Input schemas for user management
export const createUserInputSchema = z.object({
  username: z.string(),
  password: z.string(),
  role: userRoleSchema,
  nama: z.string(),
  nip: z.string().nullable(),
  email: z.string().email().nullable()
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().optional(),
  password: z.string().optional(),
  role: userRoleSchema.optional(),
  nama: z.string().optional(),
  nip: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  is_active: z.boolean().optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

// Input schemas for Dapodik configuration
export const createDapodikConfigInputSchema = z.object({
  endpoint_url: z.string().url(),
  api_key: z.string().nullable()
});

export type CreateDapodikConfigInput = z.infer<typeof createDapodikConfigInputSchema>;

// Input schemas for grades
export const createGradeInputSchema = z.object({
  student_id: z.number(),
  teaching_assignment_id: z.number(),
  academic_year_id: z.number(),
  pengetahuan: z.number().nullable(),
  keterampilan: z.number().nullable(),
  sikap: z.string().nullable(),
  deskripsi_pengetahuan: z.string().nullable(),
  deskripsi_keterampilan: z.string().nullable()
});

export type CreateGradeInput = z.infer<typeof createGradeInputSchema>;

export const updateGradeInputSchema = z.object({
  id: z.number(),
  pengetahuan: z.number().nullable().optional(),
  keterampilan: z.number().nullable().optional(),
  sikap: z.string().nullable().optional(),
  deskripsi_pengetahuan: z.string().nullable().optional(),
  deskripsi_keterampilan: z.string().nullable().optional()
});

export type UpdateGradeInput = z.infer<typeof updateGradeInputSchema>;

// Input schemas for attendance
export const createAttendanceInputSchema = z.object({
  student_id: z.number(),
  teaching_assignment_id: z.number().nullable(),
  academic_year_id: z.number(),
  tanggal: z.coerce.date(),
  status: attendanceStatusSchema,
  keterangan: z.string().nullable()
});

export type CreateAttendanceInput = z.infer<typeof createAttendanceInputSchema>;

// Input schemas for homeroom notes
export const createHomeroomNoteInputSchema = z.object({
  student_id: z.number(),
  class_id: z.number(),
  academic_year_id: z.number(),
  catatan: z.string().nullable(),
  saran: z.string().nullable()
});

export type CreateHomeroomNoteInput = z.infer<typeof createHomeroomNoteInputSchema>;

// Input schemas for print settings
export const updatePrintSettingsInputSchema = z.object({
  paper_size: paperSizeSchema.optional(),
  orientation: orientationSchema.optional(),
  margin_top: z.number().optional(),
  margin_bottom: z.number().optional(),
  margin_left: z.number().optional(),
  margin_right: z.number().optional()
});

export type UpdatePrintSettingsInput = z.infer<typeof updatePrintSettingsInputSchema>;

// Dashboard statistics schema
export const dashboardStatsSchema = z.object({
  total_teachers: z.number(),
  total_students: z.number(),
  online_users: z.number(),
  total_classes: z.number(),
  total_subjects: z.number()
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;

// Grade status schema
export const gradeStatusSchema = z.object({
  class_id: z.number(),
  class_name: z.string(),
  subject_id: z.number(),
  subject_name: z.string(),
  teacher_name: z.string(),
  total_students: z.number(),
  graded_students: z.number(),
  percentage: z.number()
});

export type GradeStatus = z.infer<typeof gradeStatusSchema>;