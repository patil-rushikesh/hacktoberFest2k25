"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Award, Zap, Heart, Code, Users, Trophy, Target } from "lucide-react"

export function DigitalBadges() {
  const [hoveredBadge, setHoveredBadge] = useState<number | null>(null)

  const badges = [
    {
      icon: Star,
      name: "First Contribution",
      description: "Made your very first pull request",
      color: "bg-yellow-500",
      progress: 0,
      requirement: "Submit 1 pull request",
    },
    {
      icon: Code,
      name: "Code Warrior",
      description: "Contributed to 3 different projects",
      color: "bg-blue-500",
      progress: 33,
      requirement: "Contribute to 3 projects",
    },
    {
      icon: Users,
      name: "Community Helper",
      description: "Helped other contributors in discussions",
      color: "bg-green-500",
      progress: 67,
      requirement: "Help 5 community members",
    },
    {
      icon: Heart,
      name: "Open Source Advocate",
      description: "Shared your journey on social media",
      color: "bg-pink-500",
      progress: 100,
      requirement: "Share 3 social posts",
    },
    {
      icon: Zap,
      name: "Speed Demon",
      description: "Completed daily challenges",
      color: "bg-orange-500",
      progress: 85,
      requirement: "Complete 5 daily challenges",
    },
    {
      icon: Award,
      name: "Mentor",
      description: "Guided newcomers through their first contributions",
      color: "bg-purple-500",
      progress: 50,
      requirement: "Mentor 3 newcomers",
    },
    {
      icon: Trophy,
      name: "Project Champion",
      description: "Led a project to significant milestone",
      color: "bg-amber-500",
      progress: 0,
      requirement: "Lead a project milestone",
    },
    {
      icon: Target,
      name: "Goal Crusher",
      description: "Completed all weekly objectives",
      color: "bg-red-500",
      progress: 25,
      requirement: "Complete all weekly goals",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Earn Digital Badges</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 px-4 sm:px-0">
            Track your progress and celebrate achievements with our interactive badge system. Share your accomplishments
            on GitHub and LinkedIn!
          </p>
          <Badge variant="outline" className="border-accent text-accent text-sm">
            New badges unlock as you contribute
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {badges.map((badge, index) => (
            <Card
              key={index}
              className={`border-border hover:border-accent/50 transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                hoveredBadge === index ? "shadow-lg shadow-accent/20" : ""
              }`}
              onMouseEnter={() => setHoveredBadge(index)}
              onMouseLeave={() => setHoveredBadge(null)}
            >
              <CardHeader className="text-center pb-2 px-4 sm:px-6">
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 ${badge.color} rounded-full flex items-center justify-center mx-auto mb-3 transition-transform duration-300 ${
                    hoveredBadge === index ? "scale-110" : ""
                  }`}
                >
                  <badge.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <CardTitle className="text-base sm:text-lg">{badge.name}</CardTitle>
                <CardDescription className="text-xs sm:text-sm">{badge.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 px-4 sm:px-6">
                <div className="space-y-3">
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${badge.color}`}
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground text-center">{badge.progress}% Complete</div>
                  <div className="text-xs text-center font-medium leading-relaxed">{badge.requirement}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-card rounded-lg p-4 sm:p-6 border border-border max-w-2xl mx-auto">
            <h3 className="text-lg sm:text-xl font-bold mb-3">Share Your Achievements</h3>
            <p className="text-muted-foreground mb-4 text-sm sm:text-base leading-relaxed">
              Once earned, badges can be displayed on your GitHub profile, LinkedIn, or personal website. Show the world
              your open source contributions!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent text-sm sm:text-base"
              >
                Connect GitHub Profile
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent text-sm sm:text-base"
              >
                Share on LinkedIn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
