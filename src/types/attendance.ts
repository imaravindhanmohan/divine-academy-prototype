export interface Attendance {
  id: string

  studentId: string

  classDate: string

  attendanceScore: number
  techniqueScore: number
  disciplineScore: number
  effortScore: number
  fitnessScore: number

  totalScore: number

  remarks?: string
}