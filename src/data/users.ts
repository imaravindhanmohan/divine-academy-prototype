import type { User } from "../types/user"

export const users: User[] = [
  {
    id: "user-master-001",
    username: "master",
    role: "master",
    isActive: true,
  },
  {
    id: "user-instructor-001",
    username: "instructor001",
    role: "instructor",
    isActive: true,
    branchId: "thiruvanmiyur",
  },
]
