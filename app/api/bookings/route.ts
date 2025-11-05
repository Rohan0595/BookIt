import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const { userId, experienceId, date, participants, totalPrice, promoCode } = await request.json()

    if (!userId || !experienceId || !date || !participants) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const booking = {
      userId,
      experienceId,
      date,
      participants,
      totalPrice,
      promoCode: promoCode || null,
      status: "confirmed",
      createdAt: new Date(),
      bookingId: `BK-${Date.now()}`,
    }

    const result = await db.collection("bookings").insertOne(booking)

    return NextResponse.json(
      { message: "Booking created successfully", booking: { ...booking, _id: result.insertedId } },
      { status: 201 },
    )
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    const db = await getDatabase()
    const bookings = await db.collection("bookings").find({ userId }).toArray()

    return NextResponse.json(bookings)
  } catch (error) {
    console.error("Get bookings error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
