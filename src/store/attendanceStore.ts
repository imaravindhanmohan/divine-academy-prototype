import type { Attendance } from "../types/attendance"
import { addHistory } from "./historyStore"

export interface AttendanceStoreContext {
  students: import("../types/student").Student[]
  attendance: Attendance[]
  history: import("../types/history").StudentHistory[]
  notifyChanged: () => void
}

export function calculateAttendanceTotal(
  attendanceScore: number,
  techniqueScore: number,
  disciplineScore: number,
  effortScore: number,
  fitnessScore: number
): number {
  return (
    attendanceScore +
    techniqueScore +
    disciplineScore +
    effortScore +
    fitnessScore
  )
}

function generateAttendanceId(
  attendance: Attendance[]
): string {
  const highestNumber = attendance.reduce(
    (highest, record) => {
      const number = Number(
        record.id.replace("ATT", "")
      )

      return Number.isNaN(number)
        ? highest
        : Math.max(highest, number)
    },
    0
  )

  return `ATT${String(highestNumber + 1).padStart(3, "0")}`
}

export function addAttendance(
  context: AttendanceStoreContext,
  attendance: Omit<Attendance, "id" | "totalScore">
): boolean {
  const duplicate = context.attendance.some(
    (record) =>
      record.studentId === attendance.studentId &&
      record.classDate === attendance.classDate
  )

  if (duplicate) {
    return false
  }

  const totalScore = calculateAttendanceTotal(
    attendance.attendanceScore,
    attendance.techniqueScore,
    attendance.disciplineScore,
    attendance.effortScore,
    attendance.fitnessScore
  )

  context.attendance.push({
    id: generateAttendanceId(context.attendance),
    ...attendance,
    totalScore,
  })

  const student = context.students.find(
    (item) => item.id === attendance.studentId
  )

  if (student) {
    addHistory(context, {
      studentId: student.id,
      type: "attendance",
      date: attendance.classDate,
      title: "Attendance Recorded",
      description: `${student.name} attended the academy class and received a total performance score of ${totalScore}/10.`,
    })
  } else {
    context.notifyChanged()
  }

  return true
}

export function updateAttendance(
  context: AttendanceStoreContext,
  attendanceId: string,
  updates: Partial<
    Omit<Attendance, "id" | "totalScore">
  >
): boolean {
  const index = context.attendance.findIndex(
    (record) => record.id === attendanceId
  )

  if (index === -1) {
    return false
  }

  const currentRecord = context.attendance[index]

  const updatedRecord = {
    ...currentRecord,
    ...updates,
  }

  const duplicate = context.attendance.some(
    (record) =>
      record.id !== attendanceId &&
      record.studentId === updatedRecord.studentId &&
      record.classDate === updatedRecord.classDate
  )

  if (duplicate) {
    return false
  }

  const totalScore = calculateAttendanceTotal(
    updatedRecord.attendanceScore,
    updatedRecord.techniqueScore,
    updatedRecord.disciplineScore,
    updatedRecord.effortScore,
    updatedRecord.fitnessScore
  )

  context.attendance[index] = {
    ...updatedRecord,
    totalScore,
  }

  const student = context.students.find(
    (item) => item.id === updatedRecord.studentId
  )

  if (student) {
    addHistory(context, {
      studentId: student.id,
      type: "score",
      date: updatedRecord.classDate,
      title: "Performance Score Updated",
      description: `${student.name}'s performance score was updated to ${totalScore}/10.`,
    })
  } else {
    context.notifyChanged()
  }

  return true
}
