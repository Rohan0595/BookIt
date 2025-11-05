"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Experience {
  id: string
  title: string
  description: string
  price: number
  image: string
  rating: number
  reviews: number
  duration: string
  groupSize: string
  slots: Array<{ date: string; available: number }>
}

export default function DetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [experience, setExperience] = useState<Experience | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [participants, setParticipants] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const response = await fetch("/api/experiences")
        const data = await response.json()
        const exp = data.find((e: Experience) => e.id === params.id)
        setExperience(exp)
        if (exp?.slots[0]) {
          setSelectedDate(exp.slots[0].date)
        }
      } catch (error) {
        console.error("Failed to fetch experience:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchExperience()
  }, [params.id])

  const handleContinue = () => {
    if (!selectedDate) {
      alert("Please select a date")
      return
    }

    const bookingData = {
      experienceId: experience?.id,
      title: experience?.title,
      price: experience?.price,
      selectedDate,
      participants,
    }

    localStorage.setItem("bookingData", JSON.stringify(bookingData))
    router.push("/checkout")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      </div>
    )
  }

  if (!experience) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-muted-foreground">Experience not found</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img
              src={experience.image || "/placeholder.svg"}
              alt={experience.title}
              className="w-full h-96 object-cover rounded-lg mb-6"
            />
            <Card>
              <CardHeader>
                <CardTitle>{experience.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground">{experience.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-semibold">{experience.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Group Size</p>
                    <p className="font-semibold">{experience.groupSize}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold">{experience.rating}</span>
                  <span className="text-muted-foreground">({experience.reviews} reviews)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Book This Experience</CardTitle>
                <CardDescription>Select your preferred date and number of participants</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Date</label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    {experience.slots.map((slot) => (
                      <option key={slot.date} value={slot.date}>
                        {new Date(slot.date).toLocaleDateString()} - {slot.available} slots available
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Number of Participants</label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={participants.toString()}
                    onChange={(e) => {
                      const value = Number.parseInt(e.target.value) || 1
                      setParticipants(Math.max(1, Math.min(10, value)))
                    }}
                  />
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Price per person</span>
                    <span className="font-semibold">${experience.price}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-muted-foreground">Participants</span>
                    <span className="font-semibold">{participants}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${experience.price * participants}</span>
                  </div>
                </div>

                <Button onClick={handleContinue} className="w-full" size="lg">
                  Continue to Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
