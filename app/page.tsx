"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Experience {
  id: string
  title: string
  description: string
  price: number
  image: string
  rating: number
  reviews: number
  duration: string
}

export default function Home() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await fetch("/api/experiences")
        const data = await response.json()
        setExperiences(data)
      } catch (error) {
        console.error("Failed to fetch experiences:", error)
      } finally {
        setLoading(false)
      }
    }

    // Check if user is logged in
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    fetchExperiences()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center space-y-6">
            {user ? (
              <>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Welcome back,
                  </span>{" "}
                  <span className="text-foreground">{user.name}!</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                  Ready to discover your next amazing adventure? Explore our curated experiences below.
                </p>
              </>
            ) : (
              <>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Discover
                  </span>{" "}
                  <span className="text-foreground">Amazing Experiences</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                  Book unique activities and adventures from local experts. Create memories that last a lifetime.
                </p>
              </>
            )}
            <div className="flex gap-4 justify-center pt-4">
              <Link href="#experiences">
                <Button size="lg" className="text-lg px-8 py-6">
                  Explore Experiences
                </Button>
              </Link>
              {!user && (
                <Link href="/login">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                    Get Started
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold">Curated Experiences</h3>
              <p className="text-muted-foreground">Handpicked activities from trusted local experts</p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold">Top Rated</h3>
              <p className="text-muted-foreground">Experiences rated 4.5+ stars by thousands of travelers</p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold">Easy Booking</h3>
              <p className="text-muted-foreground">Secure payment and instant confirmation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <main id="experiences" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Experiences</h2>
          <p className="text-lg text-muted-foreground">Choose from our most popular adventures</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground mt-4">Loading amazing experiences...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {experiences.map((experience, index) => (
              <Link
                key={experience.id}
                href={`/details/${experience.id}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 overflow-hidden transform hover:-translate-y-2">
                  <CardHeader className="p-0 relative overflow-hidden">
                    <div className="relative w-full h-48 overflow-hidden">
                      <img
                        src={experience.image || "/placeholder.svg"}
                        alt={experience.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
                        <span className="text-yellow-500">★</span>
                        <span>{experience.rating}</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-5 space-y-3">
                    <div>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {experience.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2 text-sm">
                        {experience.description}
                      </CardDescription>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <div>
                        <div className="text-2xl font-bold text-primary">${experience.price}</div>
                        <div className="text-xs text-muted-foreground">per person</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{experience.duration}</div>
                        <div className="text-xs text-muted-foreground">{experience.reviews} reviews</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 bg-gradient-to-r from-primary/10 via-primary/5 to-background mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Adventure?</h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of travelers who have created unforgettable memories with us
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link href="#experiences">
                <Button size="lg" className="text-lg px-8">
                  Browse All Experiences
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Sign Up Now
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
