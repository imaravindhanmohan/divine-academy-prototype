import { useSyncExternalStore } from "react"

import {
  userStore,
  subscribeToUserStore,
} from "../store/userStore"

export function useUserStore() {
  return useSyncExternalStore(
    subscribeToUserStore,
    () => userStore,
    () => userStore
  )
}
