import type { Attendance } from "../types/attendance"

export const attendanceRecords: Attendance[] = [
  {
    id: "ATT001",
    studentId: "student-001",
    classDate: "2026-08-06",

    attendanceScore: 5,
    techniqueScore: 2,
    disciplineScore: 1,
    effortScore: 1,
    fitnessScore: 1,

    totalScore: 10,

    remarks: "Excellent performance",
  },

  {
    id: "ATT002",
    studentId: "student-002",
    classDate: "2026-08-06",

    attendanceScore: 5,
    techniqueScore: 1,
    disciplineScore: 1,
    effortScore: 1,
    fitnessScore: 1,

    totalScore: 9,

    remarks: "Good effort",
  },
]