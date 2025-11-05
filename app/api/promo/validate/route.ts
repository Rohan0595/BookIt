import { type NextRequest, NextResponse } from "next/server"

// Mock promo codes
const promoCodes: Record<string, { discount: number; type: "percentage" | "fixed" }> = {
  SAVE10: { discount: 10, type: "percentage" },
  SAVE20: { discount: 20, type: "percentage" },
  FLAT50: { discount: 50, type: "fixed" },
  WELCOME: { discount: 15, type: "percentage" },
}

export async function POST(request: NextRequest) {
  try {
    const { code, totalPrice } = await request.json()

    if (!code) {
      return NextResponse.json({ error: "Promo code is required" }, { status: 400 })
    }

    const promo = promoCodes[code.toUpperCase()]

    if (!promo) {
      return NextResponse.json({ error: "Invalid promo code" }, { status: 400 })
    }

    const discount = promo.type === "percentage" ? (totalPrice * promo.discount) / 100 : promo.discount

    const finalPrice = Math.max(0, totalPrice - discount)

    return NextResponse.json({
      valid: true,
      discount,
      finalPrice,
      code: code.toUpperCase(),
    })
  } catch (error) {
    console.error("Promo validation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
