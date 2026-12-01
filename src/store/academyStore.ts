import { students as initialStudents } from "../data/students"
import { instructors as initialInstructors } from "../data/instructors"
import { attendanceRecords as initialAttendance } from "../data/attendance"
import { promotions as initialPromotions } from "../data/promotions"
import { historyRecords as initialHistory } from "../data/history"

import type { Student } from "../types/student"
import type { Instructor } from "../types/instructor"
import type { Attendance } from "../types/attendance"
import type { Promotion } from "../types/promotion"
import type { StudentHistory } from "../types/history"

import {
  addStudent as addStudentToStore,
  updateStudent as updateStudentInStore,
  deactivateStudent as deactivateStudentInStore,
} from "./studentStore"

import {
  addAttendance as addAttendanceToStore,
  updateAttendance as updateAttendanceInStore,
  calculateAttendanceTotal,
} from "./attendanceStore"

import {
  addPromotion as addPromotionToStore,
} from "./promotionStore"

import {
  addInstructor as addInstructorToStore,
  removeInstructor as removeInstructorFromStore,
} from "./instructorStore"

import {
  addHistory as addHistoryToStore,
} from "./historyStore"

export interface AcademyStore {
  students: Student[]
  instructors: Instructor[]
  attendance: Attendance[]
  promotions: Promotion[]
  history: StudentHistory[]
}

export const academyStore: AcademyStore = {
  students: [...initialStudents],
  instructors: [...initialInstructors],
  attendance: [...initialAttendance],
  promotions: [...initialPromotions],
  history: [...initialHistory],
}

/* =========================
   STORE SUBSCRIPTIONS
========================= */

type StoreListener = () => void

const listeners = new Set<StoreListener>()

export function subscribeToAcademyStore(
  listener: StoreListener
): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function notifyAcademyStoreChanged(): void {
  listeners.forEach((listener) => {
    listener()
  })
}

/* =========================
   SHARED STORE CONTEXTS
========================= */

function createStudentStoreContext() {
  return {
    students: academyStore.students,
    history: academyStore.history,
    notifyChanged: notifyAcademyStoreChanged,
  }
}

function createAttendanceStoreContext() {
  return {
    students: academyStore.students,
    attendance: academyStore.attendance,
    history: academyStore.history,
    notifyChanged: notifyAcademyStoreChanged,
  }
}

function createPromotionStoreContext() {
  return {
    students: academyStore.students,
    promotions: academyStore.promotions,
    history: academyStore.history,
    notifyChanged: notifyAcademyStoreChanged,
  }
}

function createInstructorStoreContext() {
  return {
    students: academyStore.students,
    instructors: academyStore.instructors,
    history: academyStore.history,
    notifyChanged: notifyAcademyStoreChanged,
  }
}

function createHistoryStoreContext() {
  return {
    history: academyStore.history,
    notifyChanged: notifyAcademyStoreChanged,
  }
}

/* =========================
   HISTORY
========================= */

export function addHistory(
  history: Omit<StudentHistory, "id">
): void {
  addHistoryToStore(
    createHistoryStoreContext(),
    history
  )
}

/* =========================
   STUDENTS
========================= */

export function addStudent(
  student: Student
): void {
  addStudentToStore(
    createStudentStoreContext(),
    student
  )
}

export function updateStudent(
  studentId: string,
  updates: Partial<Student>
): void {
  updateStudentInStore(
    createStudentStoreContext(),
    studentId,
    updates
  )
}

export function deactivateStudent(
  studentId: string
): void {
  deactivateStudentInStore(
    createStudentStoreContext(),
    studentId
  )
}

/* =========================
   ATTENDANCE
========================= */

export {
  calculateAttendanceTotal,
}

export function addAttendance(
  attendance: Omit<Attendance, "id" | "totalScore">
): boolean {
  return addAttendanceToStore(
    createAttendanceStoreContext(),
    attendance
  )
}

export function updateAttendance(
  attendanceId: string,
  updates: Partial<
    Omit<Attendance, "id" | "totalScore">
  >
): boolean {
  return updateAttendanceInStore(
    createAttendanceStoreContext(),
    attendanceId,
    updates
  )
}

/* =========================
   PROMOTIONS
========================= */

export function addPromotion(
  promotion: Omit<Promotion, "id">
): void {
  addPromotionToStore(
    createPromotionStoreContext(),
    promotion
  )
}

/* =========================
   INSTRUCTORS
========================= */

export function addInstructor(
  studentId: string,
  branchId: string
): boolean {
  return addInstructorToStore(
    createInstructorStoreContext(),
    studentId,
    branchId
  )
}

export function removeInstructor(
  instructorId: string
): boolean {
  return removeInstructorFromStore(
    createInstructorStoreContext(),
    instructorId
  )
}
