import { 
  serial, 
  text, 
  pgTable, 
  timestamp, 
  integer, 
  boolean, 
  date,
  pgEnum,
  numeric,
  real
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['ADMIN', 'GURU', 'WALI_KELAS', 'GURU_BK']);
export const genderEnum = pgEnum('gender', ['L', 'P']);
export const paperSizeEnum = pgEnum('paper_size', ['A4', 'A3', 'LETTER', 'LEGAL']);
export const orientationEnum = pgEnum('orientation', ['PORTRAIT', 'LANDSCAPE']);
export const attendanceStatusEnum = pgEnum('attendance_status', ['HADIR', 'SAKIT', 'IZIN', 'ALPHA']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull(),
  nama: text('nama').notNull(),
  nip: text('nip'),
  email: text('email'),
  is_active: boolean('is_active').default(true).notNull(),
  last_login: timestamp('last_login'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Academic years table
export const academicYearsTable = pgTable('academic_years', {
  id: serial('id').primaryKey(),
  nama: text('nama').notNull(),
  tahun_mulai: integer('tahun_mulai').notNull(),
  tahun_selesai: integer('tahun_selesai').notNull(),
  semester: integer('semester').notNull(),
  is_active: boolean('is_active').default(false).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Dapodik configuration table
export const dapodikConfigsTable = pgTable('dapodik_configs', {
  id: serial('id').primaryKey(),
  endpoint_url: text('endpoint_url').notNull(),
  api_key: text('api_key'),
  last_sync: timestamp('last_sync'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Schools table
export const schoolsTable = pgTable('schools', {
  id: serial('id').primaryKey(),
  npsn: text('npsn').notNull().unique(),
  nama: text('nama').notNull(),
  alamat: text('alamat'),
  kota: text('kota'),
  provinsi: text('provinsi'),
  kode_pos: text('kode_pos'),
  kepala_sekolah: text('kepala_sekolah'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Teachers table (PTK from Dapodik)
export const teachersTable = pgTable('teachers', {
  id: serial('id').primaryKey(),
  ptk_id: text('ptk_id'),
  nip: text('nip'),
  nama: text('nama').notNull(),
  jenis_kelamin: genderEnum('jenis_kelamin'),
  tempat_lahir: text('tempat_lahir'),
  tanggal_lahir: date('tanggal_lahir'),
  alamat: text('alamat'),
  no_telepon: text('no_telepon'),
  email: text('email'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Students table (Peserta Didik from Dapodik)
export const studentsTable = pgTable('students', {
  id: serial('id').primaryKey(),
  peserta_didik_id: text('peserta_didik_id'),
  nisn: text('nisn'),
  nis: text('nis'),
  nama: text('nama').notNull(),
  jenis_kelamin: genderEnum('jenis_kelamin'),
  tempat_lahir: text('tempat_lahir'),
  tanggal_lahir: date('tanggal_lahir'),
  alamat: text('alamat'),
  nama_ayah: text('nama_ayah'),
  nama_ibu: text('nama_ibu'),
  no_telepon: text('no_telepon'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Classes table (Rombongan Belajar from Dapodik)
export const classesTable = pgTable('classes', {
  id: serial('id').primaryKey(),
  rombel_id: text('rombel_id'),
  nama: text('nama').notNull(),
  tingkat: integer('tingkat').notNull(),
  jurusan: text('jurusan'),
  wali_kelas_id: integer('wali_kelas_id'),
  academic_year_id: integer('academic_year_id').notNull(),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Subjects table (Mata Pelajaran from Dapodik)
export const subjectsTable = pgTable('subjects', {
  id: serial('id').primaryKey(),
  mapel_id: text('mapel_id'),
  nama: text('nama').notNull(),
  kode: text('kode'),
  kelompok: text('kelompok'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Teaching assignments table (Pembelajaran from Dapodik)
export const teachingAssignmentsTable = pgTable('teaching_assignments', {
  id: serial('id').primaryKey(),
  pembelajaran_id: text('pembelajaran_id'),
  teacher_id: integer('teacher_id').notNull(),
  class_id: integer('class_id').notNull(),
  subject_id: integer('subject_id').notNull(),
  academic_year_id: integer('academic_year_id').notNull(),
  jam_mengajar: integer('jam_mengajar'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Class enrollments table
export const classEnrollmentsTable = pgTable('class_enrollments', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull(),
  class_id: integer('class_id').notNull(),
  academic_year_id: integer('academic_year_id').notNull(),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Extracurriculars table
export const extracurricularsTable = pgTable('extracurriculars', {
  id: serial('id').primaryKey(),
  ekstrakurikuler_id: text('ekstrakurikuler_id'),
  nama: text('nama').notNull(),
  deskripsi: text('deskripsi'),
  pembina_id: integer('pembina_id'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Grades table
export const gradesTable = pgTable('grades', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull(),
  teaching_assignment_id: integer('teaching_assignment_id').notNull(),
  academic_year_id: integer('academic_year_id').notNull(),
  pengetahuan: real('pengetahuan'),
  keterampilan: real('keterampilan'),
  sikap: text('sikap'),
  deskripsi_pengetahuan: text('deskripsi_pengetahuan'),
  deskripsi_keterampilan: text('deskripsi_keterampilan'),
  input_by: integer('input_by').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Attendance table
export const attendanceTable = pgTable('attendance', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull(),
  teaching_assignment_id: integer('teaching_assignment_id'),
  academic_year_id: integer('academic_year_id').notNull(),
  tanggal: date('tanggal').notNull(),
  status: attendanceStatusEnum('status').notNull(),
  keterangan: text('keterangan'),
  input_by: integer('input_by').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Attendance summary table
export const attendanceSummaryTable = pgTable('attendance_summary', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull(),
  class_id: integer('class_id').notNull(),
  academic_year_id: integer('academic_year_id').notNull(),
  total_hadir: integer('total_hadir').default(0).notNull(),
  total_sakit: integer('total_sakit').default(0).notNull(),
  total_izin: integer('total_izin').default(0).notNull(),
  total_alpha: integer('total_alpha').default(0).notNull(),
  input_by: integer('input_by').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Homeroom notes table
export const homeroomNotesTable = pgTable('homeroom_notes', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull(),
  class_id: integer('class_id').notNull(),
  academic_year_id: integer('academic_year_id').notNull(),
  catatan: text('catatan'),
  saran: text('saran'),
  input_by: integer('input_by').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Report mapping table
export const reportMappingsTable = pgTable('report_mappings', {
  id: serial('id').primaryKey(),
  academic_year_id: integer('academic_year_id').notNull(),
  nama_kepsek: text('nama_kepsek'),
  nip_kepsek: text('nip_kepsek'),
  tempat_sekolah: text('tempat_sekolah'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Report dates table
export const reportDatesTable = pgTable('report_dates', {
  id: serial('id').primaryKey(),
  academic_year_id: integer('academic_year_id').notNull(),
  tanggal_rapor: date('tanggal_rapor').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Print settings table
export const printSettingsTable = pgTable('print_settings', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull(),
  paper_size: paperSizeEnum('paper_size').default('A4').notNull(),
  orientation: orientationEnum('orientation').default('PORTRAIT').notNull(),
  margin_top: real('margin_top').default(2.5).notNull(),
  margin_bottom: real('margin_bottom').default(2.5).notNull(),
  margin_left: real('margin_left').default(2.5).notNull(),
  margin_right: real('margin_right').default(2.5).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Backup history table
export const backupHistoryTable = pgTable('backup_history', {
  id: serial('id').primaryKey(),
  filename: text('filename').notNull(),
  file_size: integer('file_size').notNull(),
  created_by: integer('created_by').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Relations
export const usersRelations = relations(usersTable, ({ many }) => ({
  grades: many(gradesTable, { relationName: 'gradeInputBy' }),
  attendance: many(attendanceTable, { relationName: 'attendanceInputBy' }),
  attendanceSummary: many(attendanceSummaryTable, { relationName: 'attendanceSummaryInputBy' }),
  homeroomNotes: many(homeroomNotesTable, { relationName: 'homeroomNoteInputBy' }),
  printSettings: many(printSettingsTable),
  backupHistory: many(backupHistoryTable)
}));

export const academicYearsRelations = relations(academicYearsTable, ({ many }) => ({
  classes: many(classesTable),
  teachingAssignments: many(teachingAssignmentsTable),
  classEnrollments: many(classEnrollmentsTable),
  grades: many(gradesTable),
  attendance: many(attendanceTable),
  attendanceSummary: many(attendanceSummaryTable),
  homeroomNotes: many(homeroomNotesTable),
  reportMappings: many(reportMappingsTable),
  reportDates: many(reportDatesTable)
}));

export const teachersRelations = relations(teachersTable, ({ many }) => ({
  teachingAssignments: many(teachingAssignmentsTable),
  classesAsWali: many(classesTable, { relationName: 'waliKelas' }),
  extracurricularsAsPembina: many(extracurricularsTable, { relationName: 'pembina' })
}));

export const studentsRelations = relations(studentsTable, ({ many }) => ({
  classEnrollments: many(classEnrollmentsTable),
  grades: many(gradesTable),
  attendance: many(attendanceTable),
  attendanceSummary: many(attendanceSummaryTable),
  homeroomNotes: many(homeroomNotesTable)
}));

export const classesRelations = relations(classesTable, ({ one, many }) => ({
  waliKelas: one(teachersTable, {
    fields: [classesTable.wali_kelas_id],
    references: [teachersTable.id],
    relationName: 'waliKelas'
  }),
  academicYear: one(academicYearsTable, {
    fields: [classesTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  teachingAssignments: many(teachingAssignmentsTable),
  classEnrollments: many(classEnrollmentsTable),
  attendanceSummary: many(attendanceSummaryTable),
  homeroomNotes: many(homeroomNotesTable)
}));

export const subjectsRelations = relations(subjectsTable, ({ many }) => ({
  teachingAssignments: many(teachingAssignmentsTable)
}));

export const teachingAssignmentsRelations = relations(teachingAssignmentsTable, ({ one, many }) => ({
  teacher: one(teachersTable, {
    fields: [teachingAssignmentsTable.teacher_id],
    references: [teachersTable.id]
  }),
  class: one(classesTable, {
    fields: [teachingAssignmentsTable.class_id],
    references: [classesTable.id]
  }),
  subject: one(subjectsTable, {
    fields: [teachingAssignmentsTable.subject_id],
    references: [subjectsTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [teachingAssignmentsTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  grades: many(gradesTable),
  attendance: many(attendanceTable)
}));

export const classEnrollmentsRelations = relations(classEnrollmentsTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [classEnrollmentsTable.student_id],
    references: [studentsTable.id]
  }),
  class: one(classesTable, {
    fields: [classEnrollmentsTable.class_id],
    references: [classesTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [classEnrollmentsTable.academic_year_id],
    references: [academicYearsTable.id]
  })
}));

export const extracurricularsRelations = relations(extracurricularsTable, ({ one }) => ({
  pembina: one(teachersTable, {
    fields: [extracurricularsTable.pembina_id],
    references: [teachersTable.id],
    relationName: 'pembina'
  })
}));

export const gradesRelations = relations(gradesTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [gradesTable.student_id],
    references: [studentsTable.id]
  }),
  teachingAssignment: one(teachingAssignmentsTable, {
    fields: [gradesTable.teaching_assignment_id],
    references: [teachingAssignmentsTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [gradesTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  inputBy: one(usersTable, {
    fields: [gradesTable.input_by],
    references: [usersTable.id],
    relationName: 'gradeInputBy'
  })
}));

export const attendanceRelations = relations(attendanceTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [attendanceTable.student_id],
    references: [studentsTable.id]
  }),
  teachingAssignment: one(teachingAssignmentsTable, {
    fields: [attendanceTable.teaching_assignment_id],
    references: [teachingAssignmentsTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [attendanceTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  inputBy: one(usersTable, {
    fields: [attendanceTable.input_by],
    references: [usersTable.id],
    relationName: 'attendanceInputBy'
  })
}));

export const attendanceSummaryRelations = relations(attendanceSummaryTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [attendanceSummaryTable.student_id],
    references: [studentsTable.id]
  }),
  class: one(classesTable, {
    fields: [attendanceSummaryTable.class_id],
    references: [classesTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [attendanceSummaryTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  inputBy: one(usersTable, {
    fields: [attendanceSummaryTable.input_by],
    references: [usersTable.id],
    relationName: 'attendanceSummaryInputBy'
  })
}));

export const homeroomNotesRelations = relations(homeroomNotesTable, ({ one }) => ({
  student: one(studentsTable, {
    fields: [homeroomNotesTable.student_id],
    references: [studentsTable.id]
  }),
  class: one(classesTable, {
    fields: [homeroomNotesTable.class_id],
    references: [classesTable.id]
  }),
  academicYear: one(academicYearsTable, {
    fields: [homeroomNotesTable.academic_year_id],
    references: [academicYearsTable.id]
  }),
  inputBy: one(usersTable, {
    fields: [homeroomNotesTable.input_by],
    references: [usersTable.id],
    relationName: 'homeroomNoteInputBy'
  })
}));

export const reportMappingsRelations = relations(reportMappingsTable, ({ one }) => ({
  academicYear: one(academicYearsTable, {
    fields: [reportMappingsTable.academic_year_id],
    references: [academicYearsTable.id]
  })
}));

export const reportDatesRelations = relations(reportDatesTable, ({ one }) => ({
  academicYear: one(academicYearsTable, {
    fields: [reportDatesTable.academic_year_id],
    references: [academicYearsTable.id]
  })
}));

export const printSettingsRelations = relations(printSettingsTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [printSettingsTable.user_id],
    references: [usersTable.id]
  })
}));

export const backupHistoryRelations = relations(backupHistoryTable, ({ one }) => ({
  createdBy: one(usersTable, {
    fields: [backupHistoryTable.created_by],
    references: [usersTable.id]
  })
}));

// Export all tables for proper query building
export const tables = {
  users: usersTable,
  academicYears: academicYearsTable,
  dapodikConfigs: dapodikConfigsTable,
  schools: schoolsTable,
  teachers: teachersTable,
  students: studentsTable,
  classes: classesTable,
  subjects: subjectsTable,
  teachingAssignments: teachingAssignmentsTable,
  classEnrollments: classEnrollmentsTable,
  extracurriculars: extracurricularsTable,
  grades: gradesTable,
  attendance: attendanceTable,
  attendanceSummary: attendanceSummaryTable,
  homeroomNotes: homeroomNotesTable,
  reportMappings: reportMappingsTable,
  reportDates: reportDatesTable,
  printSettings: printSettingsTable,
  backupHistory: backupHistoryTable
};