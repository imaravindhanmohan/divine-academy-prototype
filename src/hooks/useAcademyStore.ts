import { useSyncExternalStore } from "react"

import {
  academyStore,
  subscribeToAcademyStore,
} from "../store/academyStore"

export function useAcademyStore() {
  return useSyncExternalStore(
    subscribeToAcademyStore,
    () => academyStore,
    () => academyStore
  )
}