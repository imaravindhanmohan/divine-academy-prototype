import { users as initialUsers } from "../data/users"
import type { User } from "../types/user"

export interface UserStore {
  users: User[]
  currentUser: User | null
}

export const userStore: UserStore = {
  users: [...initialUsers],
  currentUser: null,
}

type UserStoreListener = () => void

const listeners = new Set<UserStoreListener>()

export function subscribeToUserStore(
  listener: UserStoreListener
): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function notifyUserStoreChanged(): void {
  listeners.forEach((listener) => {
    listener()
  })
}

export function login(username: string): boolean {
  const user = userStore.users.find(
    (item) =>
      item.username.toLowerCase() ===
        username.trim().toLowerCase() &&
      item.isActive
  )

  if (!user) {
    return false
  }

  userStore.currentUser = user
  notifyUserStoreChanged()

  return true
}

export function logout(): void {
  userStore.currentUser = null
  notifyUserStoreChanged()
}

export function isMaster(): boolean {
  return userStore.currentUser?.role === "master"
}

export function isInstructor(): boolean {
  return userStore.currentUser?.role === "instructor"
}

export function getCurrentUserBranchId():
  | string
  | undefined {
  return userStore.currentUser?.branchId
}
