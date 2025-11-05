"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Booking {
  bookingId: string
  experienceId: string
  date: string
  participants: number
  totalPrice: number
  promoCode: string | null
  status: string
}

export default function ResultPage() {
  const searchParams = useSearchParams()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [isSuccess, setIsSuccess] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    // Check for success/failure from URL params
    const status = searchParams.get("status")
    const error = searchParams.get("error")

    if (status === "failed" || error) {
      setIsSuccess(false)
      setErrorMessage(error || "Booking failed. Please try again.")
      return
    }

    // Get booking data from localStorage
    const data = localStorage.getItem("lastBooking")
    if (data) {
      setBooking(JSON.parse(data))
      setIsSuccess(true)
    } else {
      setIsSuccess(false)
      setErrorMessage("No booking found. Please start over.")
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-12">
        <Card>
          <CardHeader className="text-center">
            {isSuccess ? (
              <>
                <div className="mb-4 text-5xl text-green-500">✓</div>
                <CardTitle className="text-3xl">Booking Confirmed!</CardTitle>
                <CardDescription>Your experience has been successfully booked</CardDescription>
              </>
            ) : (
              <>
                <div className="mb-4 text-5xl text-red-500">✗</div>
                <CardTitle className="text-3xl">Booking Failed</CardTitle>
                <CardDescription>{errorMessage}</CardDescription>
              </>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {isSuccess && booking && (
              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Booking ID</span>
                    <span className="font-semibold">{booking.bookingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-semibold">{new Date(booking.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Participants</span>
                    <span className="font-semibold">{booking.participants}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="font-bold text-lg text-primary">${booking.totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {booking.promoCode && (
                  <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Promo code <span className="font-semibold">{booking.promoCode}</span> applied
                    </p>
                  </div>
                )}

                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    A confirmation email has been sent to your registered email address.
                  </p>
                </div>
              </div>
            )}

            {!isSuccess && (
              <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg">
                <p className="text-sm text-red-700 dark:text-red-300">{errorMessage}</p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                  If this issue persists, please contact support or try again later.
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  Browse More Experiences
                </Button>
              </Link>
              {!isSuccess && (
                <Link href="/checkout" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Try Again
                  </Button>
                </Link>
              )}
              <Link href="/" className="flex-1">
                <Button className="w-full">Back to Home</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
