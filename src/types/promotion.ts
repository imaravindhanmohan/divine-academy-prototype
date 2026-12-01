export interface Promotion {
  id: string

  studentId: string

  previousBelt: string
  newBelt: string

  promotionDate: string

  remarks?: string
}