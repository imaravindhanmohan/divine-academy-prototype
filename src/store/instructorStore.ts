import type { Instructor } from "../types/instructor"
import { addHistory } from "./historyStore"

export interface InstructorStoreContext {
  students: import("../types/student").Student[]
  instructors: Instructor[]
  history: import("../types/history").StudentHistory[]
  notifyChanged: () => void
}

function generateInstructorCode(
  instructors: Instructor[]
): string {
  const highestNumber = instructors.reduce(
    (highest, instructor) => {
      const number = Number(
        instructor.instructorCode.replace("INS", "")
      )

      return Number.isNaN(number)
        ? highest
        : Math.max(highest, number)
    },
    0
  )

  return `INS${String(highestNumber + 1).padStart(3, "0")}`
}

export function addInstructor(
  context: InstructorStoreContext,
  studentId: string,
  branchId: string
): boolean {
  const exists = context.instructors.some(
    (instructor) =>
      instructor.studentId === studentId &&
      instructor.isActive
  )

  if (exists) {
    return false
  }

  context.instructors.push({
    id: crypto.randomUUID(),
    studentId,
    instructorCode: generateInstructorCode(
      context.instructors
    ),
    branchId,
    joinedDate: new Date()
      .toISOString()
      .slice(0, 10),
    isActive: true,
  })

  const student = context.students.find(
    (item) => item.id === studentId
  )

  if (student) {
    addHistory(context, {
      studentId,
      type: "profile",
      date: new Date()
        .toISOString()
        .slice(0, 10),
      title: "Promoted To Instructor",
      description: `${student.name} was promoted to instructor.`,
    })
  } else {
    context.notifyChanged()
  }

  return true
}

export function removeInstructor(
  context: InstructorStoreContext,
  instructorId: string
): boolean {
  const index = context.instructors.findIndex(
    (item) => item.id === instructorId
  )

  if (index === -1) {
    return false
  }

  context.instructors[index] = {
    ...context.instructors[index],
    isActive: false,
  }

  context.notifyChanged()

  return true
}
