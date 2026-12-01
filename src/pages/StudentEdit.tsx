import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"

import { updateStudent } from "../store/academyStore"
import { useAcademyStore } from "../hooks/useAcademyStore"
import { branches } from "../data/branches"
import { groups } from "../data/groups"
import { belts } from "../data/belts"

function StudentEdit() {
  const navigate = useNavigate()
  const { studentId } = useParams<{ studentId: string }>()

  const store = useAcademyStore()

  const student = store.students.find(
    (item) => item.id === studentId
  )

  if (!student) {
    return (
      <main className="min-h-screen bg-[var(--color-black)] px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Academy Management
            </p>

            <h1 className="mt-4 text-3xl font-bold text-white">
              Student Not Found
            </h1>

            <p className="mt-3 text-sm text-[var(--color-muted)]">
              The student record could not be found.
            </p>

            <button
              type="button"
              onClick={() => navigate("/students")}
              className="mt-6 rounded-xl bg-[var(--color-gold)] px-6 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Back to Students
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <StudentEditForm
      studentId={student.id}
      studentCode={student.studentCode}
      initialName={student.name}
      initialDateOfBirth={student.dateOfBirth}
      initialJoinedDate={student.joinedDate}
      initialParentName={student.parentName ?? ""}
      initialPhone={student.phone}
      initialEmail={student.email ?? ""}
      initialAddress={student.address ?? ""}
      initialBranchId={student.branchId}
      initialGroupId={student.groupId}
      initialBelt={student.belt}
    />
  )
}

interface StudentEditFormProps {
  studentId: string
  studentCode: string
  initialName: string
  initialDateOfBirth: string
  initialJoinedDate: string
  initialParentName: string
  initialPhone: string
  initialEmail: string
  initialAddress: string
  initialBranchId: string
  initialGroupId: string
  initialBelt: string
}

function StudentEditForm({
  studentId,
  studentCode,
  initialName,
  initialDateOfBirth,
  initialJoinedDate,
  initialParentName,
  initialPhone,
  initialEmail,
  initialAddress,
  initialBranchId,
  initialGroupId,
  initialBelt,
}: StudentEditFormProps) {
  const navigate = useNavigate()

  const [name, setName] = useState(initialName)
  const [dateOfBirth, setDateOfBirth] = useState(initialDateOfBirth)
  const [joinedDate, setJoinedDate] = useState(initialJoinedDate)
  const [parentName, setParentName] = useState(initialParentName)
  const [phone, setPhone] = useState(initialPhone)
  const [email, setEmail] = useState(initialEmail)
  const [address, setAddress] = useState(initialAddress)
  const [branchId, setBranchId] = useState(initialBranchId)
  const [groupId, setGroupId] = useState(initialGroupId)
  const [belt, setBelt] = useState(initialBelt)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !name.trim() ||
      !dateOfBirth ||
      !joinedDate ||
      !phone.trim() ||
      !branchId ||
      !groupId
    ) {
      return
    }

    updateStudent(studentId, {
      name: name.trim(),
      dateOfBirth,
      joinedDate,
      parentName: parentName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      branchId,
      groupId,
      belt,
    })

    navigate(`/students/${studentId}`)
  }

  return (
    <main className="min-h-screen bg-[var(--color-black)] px-6 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Academy Management
          </p>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Edit Student
              </h1>

              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Update the student information below.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-card)] px-4 py-3">
              <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
                Student ID
              </p>

              <p className="mt-1 font-bold text-[var(--color-gold)]">
                {studentCode}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6"
        >
          <div className="grid gap-6 md:grid-cols-2">

            {/* Student Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Student Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Date of Birth
              </label>

              <input
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Joined Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Joined Date
              </label>

              <input
                type="date"
                value={joinedDate}
                onChange={(event) => setJoinedDate(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Parent Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Parent Name
              </label>

              <input
                type="text"
                value={parentName}
                onChange={(event) => setParentName(event.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {/* Branch */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Branch
              </label>

              <select
                value={branchId}
                onChange={(event) => setBranchId(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              >
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Group */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Group
              </label>

              <select
                value={groupId}
                onChange={(event) => setGroupId(event.target.value)}
                required
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              >
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Belt */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Belt
              </label>

              <select
                value={belt}
                onChange={(event) => setBelt(event.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              >
                {belts.map((beltItem) => {
                  const beltValue = String(beltItem)

                  return (
                    <option key={beltValue} value={beltValue}>
                      {beltValue}
                    </option>
                  )
                })}
              </select>
            </div>

          </div>

          {/* Address */}
          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-white">
              Address
            </label>

            <textarea
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              rows={4}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
            />
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">

            <button
              type="submit"
              className="rounded-xl bg-[var(--color-gold)] px-6 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => navigate(`/students/${studentId}`)}
              className="rounded-xl border border-[var(--color-border)] px-6 py-3 font-semibold text-white transition hover:border-[var(--color-gold)]"
            >
              Cancel
            </button>

          </div>
        </form>

      </div>
    </main>
  )
}

export default StudentEdit


