import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

import { deactivateStudent } from "../store/academyStore"
import { useAcademyStore } from "../hooks/useAcademyStore"

import { branches } from "../data/branches"
import { groups } from "../data/groups"

import StudentHeader from "../components/students/StudentHeader"
import StudentProfileCard from "../components/students/StudentProfileCard"
import StudentAcademyInfo from "../components/students/StudentAcademyInfo"
import StudentContactInfo from "../components/students/StudentContactInfo"
import StudentStatisticsCard from "../components/students/StudentStatisticsCard"

import StudentTabs, {
  type StudentTab,
} from "../components/students/StudentTabs"

import StudentAttendanceTab from "../components/students/StudentAttendanceTab"
import StudentScoresTab from "../components/students/StudentScoresTab"
import StudentPromotionsTab from "../components/students/StudentPromotionsTab"
import StudentHistoryTab from "../components/students/StudentHistoryTab"

function StudentDetails() {
  const navigate = useNavigate()
  const { studentId } = useParams<{ studentId: string }>()

  const store = useAcademyStore()

  const [activeTab, setActiveTab] =
    useState<StudentTab>("profile")

  const student = store.students.find(
    (item) => item.id === studentId
  )

  if (!student) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Academy Management
          </p>

          <h1 className="mt-3 text-3xl font-bold text-white">
            Student Not Found
          </h1>

          <p className="mt-3 text-sm text-[var(--color-muted)]">
            The student you are looking for does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/students")}
            className="mt-8 rounded-xl bg-[var(--color-gold)] px-6 py-3 font-semibold text-black transition hover:opacity-90"
          >
            Back to Students
          </button>
        </div>
      </main>
    )
  }

  function handleDeactivate(
    currentStudentId: string,
    currentStudentName: string
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${currentStudentName}?`
    )

    if (!confirmed) {
      return
    }

    deactivateStudent(currentStudentId)

    navigate("/students")
  }

  const branchName =
    branches.find(
      (branch) => branch.id === student.branchId
    )?.name ?? "Unknown"

  const groupName =
    groups.find(
      (group) => group.id === student.groupId
    )?.name ?? "Unknown"

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <StudentHeader
        studentName={student.name}
        onEdit={() =>
          navigate(`/students/${student.id}/edit`)
        }
        onBack={() => navigate("/students")}
        onDeactivate={() =>
          handleDeactivate(student.id, student.name)
        }
      />

      <StudentTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === "profile" && (
        <>
          <StudentStatisticsCard student={student} />

          <StudentProfileCard student={student} />

          <StudentAcademyInfo
            student={student}
            branchName={branchName}
            groupName={groupName}
          />

          <StudentContactInfo student={student} />
        </>
      )}

      {activeTab === "attendance" && (
        <StudentAttendanceTab student={student} />
      )}

      {activeTab === "scores" && (
        <StudentScoresTab student={student} />
      )}

      {activeTab === "promotions" && (
        <StudentPromotionsTab
          studentId={student.id}
        />
      )}

      {activeTab === "history" && (
        <StudentHistoryTab student={student} />
      )}
    </main>
  )
}

export default StudentDetails



