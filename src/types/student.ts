export interface Student {
  id: string
  studentCode: string

  name: string
  photo?: string

  dateOfBirth: string
  joinedDate: string

  branchId: string
  groupId: string

  belt: string

  parentName?: string
  phone: string
  email?: string
  address?: string

  isActive: boolean
}