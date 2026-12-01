import type { Promotion } from "../types/promotion"
import { addHistory } from "./historyStore"

export interface PromotionStoreContext {
  students: import("../types/student").Student[]
  promotions: Promotion[]
  history: import("../types/history").StudentHistory[]
  notifyChanged: () => void
}

function generatePromotionId(
  promotions: Promotion[]
): string {
  const highestNumber = promotions.reduce(
    (highest, promotion) => {
      const number = Number(
        promotion.id.replace("PROM", "")
      )

      return Number.isNaN(number)
        ? highest
        : Math.max(highest, number)
    },
    0
  )

  return `PROM${String(highestNumber + 1).padStart(3, "0")}`
}

export function addPromotion(
  context: PromotionStoreContext,
  promotion: Omit<Promotion, "id">
): void {
  context.promotions.push({
    id: generatePromotionId(context.promotions),
    ...promotion,
  })

  const studentIndex = context.students.findIndex(
    (item) => item.id === promotion.studentId
  )

  if (studentIndex !== -1) {
    const student = context.students[studentIndex]

    context.students[studentIndex] = {
      ...student,
      belt: promotion.newBelt,
    }

    addHistory(context, {
      studentId: student.id,
      type: "promotion",
      date: promotion.promotionDate,
      title: "Belt Promotion",
      description: `${student.name} was promoted from ${promotion.previousBelt} to ${promotion.newBelt}.`,
    })
  } else {
    context.notifyChanged()
  }
}
