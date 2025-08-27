import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  loginInputSchema,
  createUserInputSchema,
  updateUserInputSchema,
  createDapodikConfigInputSchema,
  createGradeInputSchema,
  updateGradeInputSchema,
  createAttendanceInputSchema,
  createHomeroomNoteInputSchema,
  updatePrintSettingsInputSchema,
  userRoleSchema,
  attendanceStatusSchema,
  studentSchema,
  teacherSchema
} from './schema';

// Import handlers
import { loginUser, logoutUser, getCurrentUser } from './handlers/auth';
import { getDashboardStats, getOnlineUsers } from './handlers/dashboard';
import { createUser, updateUser, getUsers, getUserById, deleteUser, createUsersFromDapodik } from './handlers/users';
import { configureDapodik, testDapodikConnection, syncDapodikData, getDapodikConfig, getSyncHistory } from './handlers/dapodik';
import { 
  getStudents, 
  getTeachers, 
  getClasses, 
  getSubjects, 
  getTeachingAssignments, 
  getExtracurriculars,
  updateStudent,
  updateTeacher 
} from './handlers/data_management';
import {
  saveGrade,
  updateGrade,
  getGradesByTeachingAssignment,
  getGradesByStudent,
  getGradeStatus,
  importGrades,
  generateGradeLedger
} from './handlers/grades';
import {
  recordAttendance,
  getAttendanceByTeachingAssignment,
  getAttendanceByStudent,
  updateAttendanceSummary,
  getAttendanceSummaryByClass,
  importAttendance,
  getAttendanceStats
} from './handlers/attendance';
import {
  saveHomeroomNote,
  getHomeroomNotesByClass,
  getHomeroomNotesByStudent,
  getClassGradeStatus,
  getStudentReportData
} from './handlers/homeroom';
import {
  updateReportMapping,
  updateReportDate,
  updatePrintSettings,
  getPrintSettings,
  generateReportCard,
  generateClassReports,
  getReportMapping,
  getReportDate
} from './handlers/reports';
import {
  createBackup,
  restoreBackup,
  getBackupHistory,
  downloadBackup,
  deleteBackup,
  validateBackup
} from './handlers/backup';
import {
  createAcademicYear,
  getAcademicYears,
  getActiveAcademicYear,
  setActiveAcademicYear,
  updateAcademicYear
} from './handlers/academic_years';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication routes
  auth: router({
    login: publicProcedure
      .input(loginInputSchema)
      .mutation(({ input }) => loginUser(input)),
    
    logout: publicProcedure
      .input(z.number().optional())
      .mutation(({ input }) => logoutUser(input || 0)),
    
    getCurrentUser: publicProcedure
      .input(z.string())
      .query(({ input }) => getCurrentUser(input))
  }),

  // Dashboard routes
  dashboard: router({
    getStats: publicProcedure
      .input(z.number())
      .query(({ input }) => getDashboardStats(input)),
    
    getOnlineUsers: publicProcedure
      .query(() => getOnlineUsers())
  }),

  // Academic year routes
  academicYears: router({
    create: publicProcedure
      .input(z.object({
        nama: z.string(),
        tahun_mulai: z.number(),
        tahun_selesai: z.number(),
        semester: z.number()
      }))
      .mutation(({ input }) => createAcademicYear(input)),
    
    getAll: publicProcedure
      .query(() => getAcademicYears()),
    
    getActive: publicProcedure
      .query(() => getActiveAcademicYear()),
    
    setActive: publicProcedure
      .input(z.number())
      .mutation(({ input }) => setActiveAcademicYear(input)),
    
    update: publicProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          nama: z.string().optional(),
          tahun_mulai: z.number().optional(),
          tahun_selesai: z.number().optional(),
          semester: z.number().optional()
        })
      }))
      .mutation(({ input }) => updateAcademicYear(input.id, input.data))
  }),

  // User management routes
  users: router({
    create: publicProcedure
      .input(createUserInputSchema)
      .mutation(({ input }) => createUser(input)),
    
    update: publicProcedure
      .input(updateUserInputSchema)
      .mutation(({ input }) => updateUser(input)),
    
    getAll: publicProcedure
      .input(z.string().optional())
      .query(({ input }) => getUsers(input)),
    
    getById: publicProcedure
      .input(z.number())
      .query(({ input }) => getUserById(input)),
    
    delete: publicProcedure
      .input(z.number())
      .mutation(({ input }) => deleteUser(input)),
    
    createFromDapodik: publicProcedure
      .mutation(() => createUsersFromDapodik())
  }),

  // Dapodik integration routes
  dapodik: router({
    configure: publicProcedure
      .input(createDapodikConfigInputSchema)
      .mutation(({ input }) => configureDapodik(input)),
    
    testConnection: publicProcedure
      .query(() => testDapodikConnection()),
    
    syncData: publicProcedure
      .mutation(() => syncDapodikData()),
    
    getConfig: publicProcedure
      .query(() => getDapodikConfig()),
    
    getSyncHistory: publicProcedure
      .query(() => getSyncHistory())
  }),

  // Data management routes
  data: router({
    students: router({
      getAll: publicProcedure
        .input(z.object({
          academicYearId: z.number().optional(),
          classId: z.number().optional()
        }).optional())
        .query(({ input }) => getStudents(input?.academicYearId, input?.classId)),
      
      update: publicProcedure
        .input(z.object({
          id: z.number(),
          data: studentSchema.omit({ id: true, created_at: true, updated_at: true }).partial()
        }))
        .mutation(({ input }) => updateStudent(input.id, input.data))
    }),

    teachers: router({
      getAll: publicProcedure
        .input(z.boolean().optional())
        .query(({ input }) => getTeachers(input)),
      
      update: publicProcedure
        .input(z.object({
          id: z.number(),
          data: teacherSchema.omit({ id: true, created_at: true, updated_at: true }).partial()
        }))
        .mutation(({ input }) => updateTeacher(input.id, input.data))
    }),

    classes: router({
      getAll: publicProcedure
        .input(z.number())
        .query(({ input }) => getClasses(input))
    }),

    subjects: router({
      getAll: publicProcedure
        .query(() => getSubjects())
    }),

    teachingAssignments: router({
      getAll: publicProcedure
        .input(z.object({
          academicYearId: z.number(),
          teacherId: z.number().optional(),
          classId: z.number().optional()
        }))
        .query(({ input }) => getTeachingAssignments(input.academicYearId, input.teacherId, input.classId))
    }),

    extracurriculars: router({
      getAll: publicProcedure
        .query(() => getExtracurriculars())
    })
  }),

  // Grade management routes
  grades: router({
    save: publicProcedure
      .input(createGradeInputSchema)
      .mutation(({ input }) => saveGrade(input, 1)), // TODO: Get userId from context
    
    update: publicProcedure
      .input(updateGradeInputSchema)
      .mutation(({ input }) => updateGrade(input, 1)), // TODO: Get userId from context
    
    getByTeachingAssignment: publicProcedure
      .input(z.object({
        teachingAssignmentId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getGradesByTeachingAssignment(input.teachingAssignmentId, input.academicYearId)),
    
    getByStudent: publicProcedure
      .input(z.object({
        studentId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getGradesByStudent(input.studentId, input.academicYearId)),
    
    getStatus: publicProcedure
      .input(z.object({
        academicYearId: z.number(),
        teacherId: z.number().optional()
      }))
      .query(({ input }) => getGradeStatus(input.academicYearId, input.teacherId)),
    
    import: publicProcedure
      .input(z.object({
        fileData: z.array(z.object({
          studentId: z.number(),
          pengetahuan: z.number().optional(),
          keterampilan: z.number().optional(),
          sikap: z.string().optional()
        })),
        teachingAssignmentId: z.number(),
        academicYearId: z.number()
      }))
      .mutation(({ input }) => importGrades(input.fileData, input.teachingAssignmentId, input.academicYearId, 1)),
    
    generateLedger: publicProcedure
      .input(z.object({
        classId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => generateGradeLedger(input.classId, input.academicYearId))
  }),

  // Attendance management routes
  attendance: router({
    record: publicProcedure
      .input(createAttendanceInputSchema)
      .mutation(({ input }) => recordAttendance(input, 1)), // TODO: Get userId from context
    
    getByTeachingAssignment: publicProcedure
      .input(z.object({
        teachingAssignmentId: z.number(),
        startDate: z.coerce.date(),
        endDate: z.coerce.date()
      }))
      .query(({ input }) => getAttendanceByTeachingAssignment(input.teachingAssignmentId, input.startDate, input.endDate)),
    
    getByStudent: publicProcedure
      .input(z.object({
        studentId: z.number(),
        academicYearId: z.number(),
        startDate: z.coerce.date().optional(),
        endDate: z.coerce.date().optional()
      }))
      .query(({ input }) => getAttendanceByStudent(input.studentId, input.academicYearId, input.startDate, input.endDate)),
    
    updateSummary: publicProcedure
      .input(z.object({
        studentId: z.number(),
        classId: z.number(),
        academicYearId: z.number(),
        summary: z.object({
          total_hadir: z.number(),
          total_sakit: z.number(),
          total_izin: z.number(),
          total_alpha: z.number()
        })
      }))
      .mutation(({ input }) => updateAttendanceSummary(input.studentId, input.classId, input.academicYearId, input.summary, 1)),
    
    getSummaryByClass: publicProcedure
      .input(z.object({
        classId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getAttendanceSummaryByClass(input.classId, input.academicYearId)),
    
    import: publicProcedure
      .input(z.object({
        fileData: z.array(z.object({
          studentId: z.number(),
          tanggal: z.coerce.date(),
          status: attendanceStatusSchema,
          keterangan: z.string().optional()
        })),
        teachingAssignmentId: z.number().nullable(),
        academicYearId: z.number()
      }))
      .mutation(({ input }) => importAttendance(input.fileData, input.teachingAssignmentId, input.academicYearId, 1)),
    
    getStats: publicProcedure
      .input(z.object({
        academicYearId: z.number(),
        classId: z.number().optional()
      }))
      .query(({ input }) => getAttendanceStats(input.academicYearId, input.classId))
  }),

  // Homeroom teacher routes
  homeroom: router({
    saveNote: publicProcedure
      .input(createHomeroomNoteInputSchema)
      .mutation(({ input }) => saveHomeroomNote(input, 1)), // TODO: Get userId from context
    
    getNotesByClass: publicProcedure
      .input(z.object({
        classId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getHomeroomNotesByClass(input.classId, input.academicYearId)),
    
    getNotesByStudent: publicProcedure
      .input(z.object({
        studentId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getHomeroomNotesByStudent(input.studentId, input.academicYearId)),
    
    getClassGradeStatus: publicProcedure
      .input(z.object({
        classId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getClassGradeStatus(input.classId, input.academicYearId)),
    
    getStudentReportData: publicProcedure
      .input(z.object({
        studentId: z.number(),
        academicYearId: z.number()
      }))
      .query(({ input }) => getStudentReportData(input.studentId, input.academicYearId))
  }),

  // Report generation routes
  reports: router({
    updateMapping: publicProcedure
      .input(z.object({
        academicYearId: z.number(),
        data: z.object({
          nama_kepsek: z.string().optional(),
          nip_kepsek: z.string().optional(),
          tempat_sekolah: z.string().optional()
        })
      }))
      .mutation(({ input }) => updateReportMapping(input.academicYearId, input.data)),
    
    updateDate: publicProcedure
      .input(z.object({
        academicYearId: z.number(),
        tanggalRapor: z.coerce.date()
      }))
      .mutation(({ input }) => updateReportDate(input.academicYearId, input.tanggalRapor)),
    
    updatePrintSettings: publicProcedure
      .input(updatePrintSettingsInputSchema)
      .mutation(({ input }) => updatePrintSettings(1, input)), // TODO: Get userId from context
    
    getPrintSettings: publicProcedure
      .query(() => getPrintSettings(1)), // TODO: Get userId from context
    
    generateReportCard: publicProcedure
      .input(z.object({
        studentId: z.number(),
        academicYearId: z.number()
      }))
      .mutation(({ input }) => generateReportCard(input.studentId, input.academicYearId)),
    
    generateClassReports: publicProcedure
      .input(z.object({
        classId: z.number(),
        academicYearId: z.number()
      }))
      .mutation(({ input }) => generateClassReports(input.classId, input.academicYearId)),
    
    getMapping: publicProcedure
      .input(z.number())
      .query(({ input }) => getReportMapping(input)),
    
    getDate: publicProcedure
      .input(z.number())
      .query(({ input }) => getReportDate(input))
  }),

  // Backup and restore routes
  backup: router({
    create: publicProcedure
      .mutation(() => createBackup(1)), // TODO: Get userId from context
    
    restore: publicProcedure
      .input(z.number())
      .mutation(({ input }) => restoreBackup(input, 1)), // TODO: Get userId from context
    
    getHistory: publicProcedure
      .query(() => getBackupHistory()),
    
    download: publicProcedure
      .input(z.number())
      .query(({ input }) => downloadBackup(input)),
    
    delete: publicProcedure
      .input(z.number())
      .mutation(({ input }) => deleteBackup(input)),
    
    validate: publicProcedure
      .input(z.number())
      .query(({ input }) => validateBackup(input))
  })
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();