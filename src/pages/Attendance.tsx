import { useMemo, useState } from "react"

import {
  addAttendance,
  updateAttendance,
} from "../store/academyStore"

import { useAcademyStore } from "../hooks/useAcademyStore"
import { useUserStore } from "../hooks/useUserStore"

import { branches } from "../data/branches"
import { groups } from "../data/groups"

import AttendanceHeader from "../components/attendance/AttendanceHeader"
import AttendanceClassSelector from "../components/attendance/AttendanceClassSelector"
import AttendanceStudentTable from "../components/attendance/AttendanceStudentTable"
import AttendanceDateRecords from "../components/attendance/AttendanceDateRecords"

function Attendance() {
  const store = useAcademyStore()
  const { currentUser } = useUserStore()

  const [classDate, setClassDate] = useState("")
  const [branchId, setBranchId] = useState("")
  const [groupId, setGroupId] = useState("")
  const [message, setMessage] = useState("")

  const isInstructor = currentUser?.role === "instructor"

  const effectiveBranchId = isInstructor
    ? currentUser?.branchId ?? ""
    : branchId

  const filteredStudents = useMemo(() => {
    return store.students.filter((student) => {
      if (!student.isActive) {
        return false
      }

      if (
        effectiveBranchId &&
        student.branchId !== effectiveBranchId
      ) {
        return false
      }

      if (groupId && student.groupId !== groupId) {
        return false
      }

      return true
    })
  }, [store.students, effectiveBranchId, groupId])

  const existingRecords = useMemo(() => {
    if (!classDate) {
      return []
    }

    return store.attendance.filter((record) => {
      if (record.classDate !== classDate) {
        return false
      }

      if (!effectiveBranchId) {
        return true
      }

      const student = store.students.find(
        (item) => item.id === record.studentId
      )

      return student?.branchId === effectiveBranchId
    })
  }, [
    store.attendance,
    store.students,
    classDate,
    effectiveBranchId,
  ])

  function getExistingRecord(studentId: string) {
    return store.attendance.find(
      (record) =>
        record.studentId === studentId &&
        record.classDate === classDate
    )
  }

  function getBranchName(branchId: string): string {
    return (
      branches.find((branch) => branch.id === branchId)?.name ??
      "Unknown"
    )
  }

  function getGroupName(groupId: string): string {
    return (
      groups.find((group) => group.id === groupId)?.name ??
      "Unknown"
    )
  }

  function handleClassDateChange(value: string) {
    setClassDate(value)
    setMessage("")
  }

  function handleBranchChange(value: string) {
    if (isInstructor) {
      return
    }

    setBranchId(value)
    setMessage("")
  }

  function handleGroupChange(value: string) {
    setGroupId(value)
    setMessage("")
  }

  function handleUpdateScores(
    attendanceId: string,
    scores: {
      attendanceScore: number
      techniqueScore: number
      disciplineScore: number
      effortScore: number
      fitnessScore: number
    }
  ) {
    const record = store.attendance.find(
      (item) => item.id === attendanceId
    )

    if (!record) {
      setMessage("Attendance record not found.")
      return
    }

    if (isInstructor) {
      const student = store.students.find(
        (item) => item.id === record.studentId
      )

      if (
        !student ||
        !currentUser?.branchId ||
        student.branchId !== currentUser.branchId
      ) {
        setMessage(
          "You do not have permission to update this attendance record."
        )
        return
      }
    }

    const success = updateAttendance(
      attendanceId,
      {
        attendanceScore: scores.attendanceScore,
        techniqueScore: scores.techniqueScore,
        disciplineScore: scores.disciplineScore,
        effortScore: scores.effortScore,
        fitnessScore: scores.fitnessScore,
      }
    )

    setMessage(
      success
        ? "Performance scores updated successfully."
        : "Unable to update performance scores."
    )
  }

  function handleSaveStudent(studentId: string) {
    if (!classDate) {
      setMessage("Please select a class date first.")
      return
    }

    const student = store.students.find(
      (item) => item.id === studentId
    )

    if (!student) {
      setMessage("Student not found.")
      return
    }

    if (isInstructor) {
      if (
        !currentUser?.branchId ||
        student.branchId !== currentUser.branchId
      ) {
        setMessage(
          "You do not have permission to record attendance for this student."
        )
        return
      }
    }

    const attendanceInput = {
      studentId,
      classDate,
      attendanceScore: 5,
      techniqueScore: 2,
      disciplineScore: 1,
      effortScore: 1,
      fitnessScore: 1,
      remarks: "",
    }

    const existingRecord = getExistingRecord(studentId)

    if (existingRecord) {
      const success = updateAttendance(
        existingRecord.id,
        attendanceInput
      )

      setMessage(
        success
          ? "Attendance record updated successfully."
          : "Unable to update attendance record."
      )

      return
    }

    const success = addAttendance(attendanceInput)

    setMessage(
      success
        ? "Attendance record added successfully."
        : "A record already exists for this student on this date."
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AttendanceHeader
        totalRecords={store.attendance.length}
      />

      <AttendanceClassSelector
        classDate={classDate}
        branchId={effectiveBranchId}
        groupId={groupId}
        message={message}
        isInstructor={isInstructor}
        onClassDateChange={handleClassDateChange}
        onBranchChange={handleBranchChange}
        onGroupChange={handleGroupChange}
      />

      <AttendanceStudentTable
        students={filteredStudents}
        classDate={classDate}
        getExistingRecord={getExistingRecord}
        getBranchName={getBranchName}
        getGroupName={getGroupName}
        onSaveStudent={handleSaveStudent}
        onUpdateScores={handleUpdateScores}
      />

      <AttendanceDateRecords
        classDate={classDate}
        records={existingRecords}
        getStudentName={(studentId: string) =>
          store.students.find(
            (student) => student.id === studentId
          )?.name ?? "Unknown"
        }
      />
    </main>
  )
}

export default Attendance
