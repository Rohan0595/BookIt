import { NextResponse } from "next/server"

// Mock experiences data
const experiences = [
  {
    id: "1",
    title: "Mountain Hiking Adventure",
    description: "Explore breathtaking mountain trails with experienced guides",
    price: 89,
    image: "/mountain-hiking.png",
    rating: 4.8,
    reviews: 234,
    duration: "6 hours",
    groupSize: "2-8 people",
    slots: [
      { date: "2024-11-15", available: 5 },
      { date: "2024-11-16", available: 3 },
      { date: "2024-11-17", available: 8 },
    ],
  },
  {
    id: "2",
    title: "Cooking Class - Italian Cuisine",
    description: "Learn authentic Italian cooking from a professional chef",
    price: 65,
    image: "/cooking-class.png",
    rating: 4.9,
    reviews: 156,
    duration: "3 hours",
    groupSize: "4-12 people",
    slots: [
      { date: "2024-11-15", available: 2 },
      { date: "2024-11-16", available: 6 },
      { date: "2024-11-18", available: 4 },
    ],
  },
  {
    id: "3",
    title: "Scuba Diving Certification",
    description: "Get certified and explore the underwater world",
    price: 199,
    image: "/scuba-diving.jpg",
    rating: 4.7,
    reviews: 89,
    duration: "2 days",
    groupSize: "1-4 people",
    slots: [
      { date: "2024-11-15", available: 1 },
      { date: "2024-11-17", available: 2 },
      { date: "2024-11-19", available: 3 },
    ],
  },
  {
    id: "4",
    title: "Photography Tour - City Landmarks",
    description: "Capture stunning photos of iconic city landmarks",
    price: 45,
    image: "/photography-tour.png",
    rating: 4.6,
    reviews: 112,
    duration: "4 hours",
    groupSize: "3-10 people",
    slots: [
      { date: "2024-11-15", available: 7 },
      { date: "2024-11-16", available: 5 },
      { date: "2024-11-17", available: 6 },
    ],
  },
]

export async function GET() {
  return NextResponse.json(experiences)
}
