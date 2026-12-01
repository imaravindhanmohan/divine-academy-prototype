import type { Student } from "../types/student"
import { addHistory } from "./historyStore"

export interface StudentStoreContext {
  students: Student[]
  history: import("../types/history").StudentHistory[]
  notifyChanged: () => void
}

export function addStudent(
  context: StudentStoreContext,
  student: Student
): void {
  context.students.push(student)

  addHistory(context, {
    studentId: student.id,
    type: "joined",
    date: student.joinedDate,
    title: "Student Joined Academy",
    description: `${student.name} joined Divine Academy.`,
  })
}

export function updateStudent(
  context: StudentStoreContext,
  studentId: string,
  updates: Partial<Student>
): void {
  const index = context.students.findIndex(
    (student) => student.id === studentId
  )

  if (index === -1) {
    return
  }

  const currentStudent = context.students[index]

  context.students[index] = {
    ...currentStudent,
    ...updates,
  }

  const changedFields = Object.keys(updates)

  if (changedFields.length > 0) {
    addHistory(context, {
      studentId,
      type: "profile",
      date: new Date().toISOString().slice(0, 10),
      title: "Student Profile Updated",
      description: `${currentStudent.name}'s student profile was updated.`,
    })
  }
}

export function deactivateStudent(
  context: StudentStoreContext,
  studentId: string
): void {
  const index = context.students.findIndex(
    (student) => student.id === studentId
  )

  if (index === -1) {
    return
  }

  const student = context.students[index]

  if (!student.isActive) {
    return
  }

  context.students[index] = {
    ...student,
    isActive: false,
  }

  addHistory(context, {
    studentId,
    type: "profile",
    date: new Date().toISOString().slice(0, 10),
    title: "Student Deactivated",
    description: `${student.name} was deactivated from the academy.`,
  })
}
