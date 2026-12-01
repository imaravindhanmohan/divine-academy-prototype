import { useState } from "react"
import type { FormEvent } from "react"

import type { Student } from "../types/student"
import { useNavigate } from "react-router-dom"

import { addStudent } from "../store/academyStore"
import { useAcademyStore } from "../hooks/useAcademyStore"
import { branches } from "../data/branches"
import { groups } from "../data/groups"
import { belts } from "../data/belts"

type StudentBelt = Student["belt"]

function StudentForm() {
  const store = useAcademyStore()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [joinedDate, setJoinedDate] = useState("")
  const [parentName, setParentName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [branchId, setBranchId] = useState("")
  const [groupId, setGroupId] = useState("")
  const [belt, setBelt] = useState<StudentBelt>("White")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !name.trim() ||
      !dateOfBirth ||
      !joinedDate ||
      !phone ||
      !branchId ||
      !groupId
    ) {
      return
    }

    const nextNumber = getNextStudentNumber(store.students)

    addStudent({
      id: `student-${nextNumber}`,
      studentCode: `DK${String(nextNumber).padStart(3, "0")}`,
      name: name.trim(),
      photo: "",
      dateOfBirth,
      joinedDate,
      branchId,
      groupId,
      belt,
      parentName: parentName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      isActive: true,
    })

    navigate("/students")
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Academy Management
        </p>

        <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          Add Student
        </h1>

        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Register a new student into Divine Academy.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6"
      >
        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Student Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter student name"
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Date of Birth
            </label>

            <input
              type="date"
              value={dateOfBirth}
              onChange={(event) => setDateOfBirth(event.target.value)}
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Joined Date
            </label>

            <input
              type="date"
              value={joinedDate}
              onChange={(event) => setJoinedDate(event.target.value)}
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Parent Name
            </label>

            <input
              type="text"
              value={parentName}
              onChange={(event) => setParentName(event.target.value)}
              placeholder="Enter parent name"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Enter phone number"
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Branch
            </label>

            <select
              value={branchId}
              onChange={(event) => setBranchId(event.target.value)}
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            >
              <option value="">Select branch</option>

              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Group
            </label>

            <select
              value={groupId}
              onChange={(event) => setGroupId(event.target.value)}
              required
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            >
              <option value="">Select group</option>

              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Belt
            </label>

            <select
              value={belt}
              onChange={(event) =>
                setBelt(event.target.value as StudentBelt)
              }
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
            >
              {belts.map((beltItem) => (
                <option
                  key={String(beltItem)}
                  value={String(beltItem)}
                >
                  {String(beltItem)}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-white">
            Address
          </label>

          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter address"
            rows={4}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none"
          />
        </div>

        <div className="mt-8 flex gap-3">

          <button
            type="submit"
            className="rounded-xl bg-[var(--color-gold)] px-6 py-3 font-semibold text-black transition hover:opacity-90"
          >
            Save Student
          </button>

          <button
            type="button"
            onClick={() => navigate("/students")}
            className="rounded-xl border border-[var(--color-border)] px-6 py-3 font-semibold text-white transition hover:border-[var(--color-gold)]"
          >
            Cancel
          </button>

        </div>
      </form>
    </main>
  )
}

function getNextStudentNumber(students: Student[]): number {
  const numbers = students
    .map((student) =>
      Number(student.studentCode.replace("DK", ""))
    )
    .filter((number) => !Number.isNaN(number))

  return Math.max(0, ...numbers) + 1
}

export default StudentForm









