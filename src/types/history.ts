export interface StudentHistory {
  id: string

  studentId: string

  type: "joined" | "attendance" | "score" | "promotion" | "profile"

  date: string

  title: string

  description: string
}