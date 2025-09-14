"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "First-time Contributor",
      avatar: "/woman-developer.png",
      quote:
        "I never thought I could contribute to open source as a beginner. The mentorship and welcoming community made all the difference. I made my first 5 contributions!",
      year: "2024",
    },
    {
      name: "Marcus Rodriguez",
      role: "Project Maintainer",
      avatar: "/man-developer.png",
      quote:
        "Hosting our project during the event brought in 50+ new contributors. The energy and enthusiasm from newcomers revitalized our entire community.",
      year: "2024",
    },
    {
      name: "Aisha Patel",
      role: "Student Developer",
      avatar: "/woman-student-developer.jpg",
      quote:
        "The daily challenges pushed me to learn new technologies. I went from knowing basic HTML to contributing to React projects in just one week!",
      year: "2023",
    },
    {
      name: "David Kim",
      role: "Career Changer",
      avatar: "/man-programmer.jpg",
      quote:
        "This event gave me the confidence to transition into tech. The portfolio I built from my contributions helped me land my first developer job.",
      year: "2023",
    },
    {
      name: "Elena Volkov",
      role: "Open Source Advocate",
      avatar: "/woman-tech-advocate.jpg",
      quote:
        "The inclusive atmosphere and focus on learning over competition made this the best open source event I've participated in. Already planning for next year!",
      year: "2024",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Community Stories</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
            Hear from past participants about their transformative experiences
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="border-border bg-card">
            <CardContent className="p-6 sm:p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                <div className="flex-shrink-0">
                  <Avatar className="w-16 h-16 sm:w-20 sm:h-20 border-2 border-accent">
                    <AvatarImage
                      src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                    />
                    <AvatarFallback className="bg-accent text-accent-foreground text-base sm:text-lg font-semibold">
                      {testimonials[currentIndex].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-6 w-6 sm:h-8 sm:w-8 text-accent mb-4 mx-auto md:mx-0" />
                  <blockquote className="text-base sm:text-lg md:text-xl text-foreground mb-6 italic leading-relaxed">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-foreground text-sm sm:text-base">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-muted-foreground text-xs sm:text-sm">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].year}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-accent" : "bg-border"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>

        {/* Past Years Highlights */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">10,000+</div>
            <div className="text-muted-foreground text-sm sm:text-base">Contributors in 2024</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">500+</div>
            <div className="text-muted-foreground text-sm sm:text-base">Projects Participated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">50,000+</div>
            <div className="text-muted-foreground text-sm sm:text-base">Pull Requests Merged</div>
          </div>
        </div>
      </div>
    </section>
  )
}
