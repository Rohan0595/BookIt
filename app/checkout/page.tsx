"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface BookingData {
  experienceId: string
  title: string
  price: number
  selectedDate: string
  participants: number
}

export default function CheckoutPage() {
  const router = useRouter()
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [finalPrice, setFinalPrice] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const data = localStorage.getItem("bookingData")
    const userData = localStorage.getItem("user")

    if (!data) {
      router.push("/")
      return
    }

    const booking = JSON.parse(data)
    setBookingData(booking)
    setFinalPrice(booking.price * booking.participants)

    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const handleApplyPromo = async () => {
    if (!promoCode) {
      setError("Please enter a promo code")
      return
    }

    try {
      const response = await fetch("/api/promo/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: promoCode,
          totalPrice: bookingData!.price * bookingData!.participants,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Invalid promo code")
        setDiscount(0)
        return
      }

      setDiscount(data.discount)
      setFinalPrice(data.finalPrice)
      setError("")
    } catch (err) {
      setError("Failed to validate promo code")
    }
  }

  const handleBooking = async () => {
    if (!user) {
      router.push("/login")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          experienceId: bookingData?.experienceId,
          date: bookingData?.selectedDate,
          participants: bookingData?.participants,
          totalPrice: finalPrice,
          promoCode: promoCode || null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Booking failed")
        // Redirect to result page with error
        router.push(`/result?status=failed&error=${encodeURIComponent(data.error || "Booking failed")}`)
        return
      }

      localStorage.setItem("lastBooking", JSON.stringify(data.booking))
      router.push("/result")
    } catch (err) {
      const errorMessage = "An error occurred. Please try again."
      setError(errorMessage)
      // Redirect to result page with error
      router.push(`/result?status=failed&error=${encodeURIComponent(errorMessage)}`)
    } finally {
      setLoading(false)
    }
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">{bookingData.title}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(bookingData.selectedDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Participants</p>
                      <p className="font-medium">{bookingData.participants}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">Apply Promo Code</h3>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    />
                    <Button onClick={handleApplyPromo} variant="outline">
                      Apply
                    </Button>
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-medium mb-3 text-muted-foreground">Available Promo Codes:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPromoCode("SAVE10")
                          setError("")
                        }}
                        className={`p-3 rounded-md border transition-colors text-left cursor-pointer ${
                          promoCode === "SAVE10"
                            ? discount > 0
                              ? "bg-primary/15 border-primary border-2"
                              : "bg-muted/60 border-primary"
                            : "bg-muted border-border hover:border-primary hover:bg-muted/80"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-semibold text-sm">SAVE10</span>
                          <span className="text-xs text-green-600 font-medium">10% OFF</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Get 10% discount</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoCode("SAVE20")
                          setError("")
                        }}
                        className={`p-3 rounded-md border transition-colors text-left cursor-pointer ${
                          promoCode === "SAVE20"
                            ? discount > 0
                              ? "bg-primary/15 border-primary border-2"
                              : "bg-muted/60 border-primary"
                            : "bg-muted border-border hover:border-primary hover:bg-muted/80"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-semibold text-sm">SAVE20</span>
                          <span className="text-xs text-green-600 font-medium">20% OFF</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Get 20% discount</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoCode("FLAT50")
                          setError("")
                        }}
                        className={`p-3 rounded-md border transition-colors text-left cursor-pointer ${
                          promoCode === "FLAT50"
                            ? discount > 0
                              ? "bg-primary/15 border-primary border-2"
                              : "bg-muted/60 border-primary"
                            : "bg-muted border-border hover:border-primary hover:bg-muted/80"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-semibold text-sm">FLAT50</span>
                          <span className="text-xs text-green-600 font-medium">$50 OFF</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Get $50 off</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoCode("WELCOME")
                          setError("")
                        }}
                        className={`p-3 rounded-md border transition-colors text-left cursor-pointer ${
                          promoCode === "WELCOME"
                            ? discount > 0
                              ? "bg-primary/15 border-primary border-2"
                              : "bg-muted/60 border-primary"
                            : "bg-muted border-border hover:border-primary hover:bg-muted/80"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-semibold text-sm">WELCOME</span>
                          <span className="text-xs text-green-600 font-medium">15% OFF</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Get 15% discount</p>
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Price Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${(bookingData.price * bookingData.participants).toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-border pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary text-lg">${finalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button onClick={handleBooking} className="w-full" size="lg" disabled={loading || !user}>
                  {loading ? "Processing..." : "Complete Booking"}
                </Button>

                {!user && (
                  <p className="text-xs text-muted-foreground text-center">Please log in to complete your booking</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
