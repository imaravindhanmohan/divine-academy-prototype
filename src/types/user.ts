import type { UserRole } from "./roles"

export interface User {
  id: string
  username: string
  role: UserRole
  isActive: boolean
  branchId?: string
}
