import type { StudentHistory } from "../types/history"

export interface HistoryStoreContext {
  history: StudentHistory[]
  notifyChanged: () => void
}

function generateHistoryId(
  history: StudentHistory[]
): string {
  const highestNumber = history.reduce(
    (highest, record) => {
      const number = Number(
        record.id.replace("HIST", "")
      )

      return Number.isNaN(number)
        ? highest
        : Math.max(highest, number)
    },
    0
  )

  return `HIST${String(highestNumber + 1).padStart(3, "0")}`
}

export function addHistory(
  context: HistoryStoreContext,
  history: Omit<StudentHistory, "id">
): void {
  context.history.push({
    id: generateHistoryId(context.history),
    ...history,
  })

  context.notifyChanged()
}
