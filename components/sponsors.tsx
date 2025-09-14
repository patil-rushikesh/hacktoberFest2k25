"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Heart, Zap } from "lucide-react"

export function Sponsors() {
  const sponsorTiers = [
    {
      tier: "Platinum",
      color: "bg-gradient-to-r from-gray-300 to-gray-500",
      sponsors: [
        { name: "TechCorp", logo: "/abstract-tech-logo.png" },
        { name: "DevTools Inc", logo: "/developer-tools-logo.png" },
      ],
    },
    {
      tier: "Gold",
      color: "bg-gradient-to-r from-yellow-400 to-yellow-600",
      sponsors: [
        { name: "CloudHost", logo: "/cloud-hosting-logo.jpg" },
        { name: "CodeAcademy", logo: "/coding-education-logo.jpg" },
        { name: "OpenSource Pro", logo: "/open-source-tools-logo.jpg" },
      ],
    },
    {
      tier: "Silver",
      color: "bg-gradient-to-r from-gray-400 to-gray-600",
      sponsors: [
        { name: "StartupHub", logo: "/startup-incubator-logo.jpg" },
        { name: "DevCommunity", logo: "/developer-community-logo.jpg" },
        { name: "TechBlog", logo: "/tech-blog-logo.png" },
        { name: "CodeReview", logo: "/code-review-platform-logo.jpg" },
      ],
    },
  ]

  const partners = [
    { name: "GitHub", logo: "/github-logo.png" },
    { name: "GitLab", logo: "/gitlab-logo.png" },
    { name: "Discord", logo: "/discord-logo.png" },
    { name: "Stack Overflow", logo: "/stack-overflow-logo.jpg" },
    { name: "Dev.to", logo: "/dev-to-logo.jpg" },
    { name: "Hashnode", logo: "/hashnode-logo.jpg" },
  ]

  return (
    <section id="sponsors" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Our Amazing Sponsors</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
            These incredible organizations make our event possible and support the open source community
          </p>
        </div>

        {/* Sponsor Tiers */}
        <div className="space-y-12 mb-16">
          {sponsorTiers.map((tier, tierIndex) => (
            <div key={tierIndex}>
              <div className="text-center mb-8">
                <Badge className={`${tier.color} text-white text-base sm:text-lg px-3 sm:px-4 py-2 font-semibold`}>
                  {tier.tier} Sponsors
                </Badge>
              </div>
              <div
                className={`grid gap-4 sm:gap-6 justify-items-center ${
                  tier.tier === "Platinum"
                    ? "grid-cols-1 sm:grid-cols-2"
                    : tier.tier === "Gold"
                      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                      : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                }`}
              >
                {tier.sponsors.map((sponsor, sponsorIndex) => (
                  <Card
                    key={sponsorIndex}
                    className="border-border hover:border-accent/50 transition-colors group cursor-pointer w-full max-w-xs"
                  >
                    <CardContent className="p-4 sm:p-6 text-center">
                      <img
                        src={sponsor.logo || "/placeholder.svg"}
                        alt={`${sponsor.name} logo`}
                        className="mx-auto mb-4 opacity-80 group-hover:opacity-100 transition-opacity max-h-12 sm:max-h-16"
                      />
                      <h3 className="font-semibold text-foreground text-sm sm:text-base">{sponsor.name}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Community Partners */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Community Partners</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Platforms and communities that help spread the word
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-3 sm:p-4 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={`${partner.name} logo`}
                  className="max-h-6 sm:max-h-8 opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Become a Sponsor */}
        <Card className="border-accent/50 bg-gradient-to-r from-accent/5 to-chart-1/5">
          <CardHeader className="text-center px-4 sm:px-6">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-accent/10 rounded-full">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
              </div>
            </div>
            <CardTitle className="text-xl sm:text-2xl">Become a Sponsor</CardTitle>
            <CardDescription className="text-base sm:text-lg">
              Support the open source community and get your brand in front of thousands of developers
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center">
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-accent mb-2" />
                <h4 className="font-semibold mb-1 text-sm sm:text-base">Brand Visibility</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Reach 10,000+ developers globally</p>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-accent mb-2" />
                <h4 className="font-semibold mb-1 text-sm sm:text-base">Community Impact</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Support open source innovation</p>
              </div>
              <div className="flex flex-col items-center">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-accent mb-2" />
                <h4 className="font-semibold mb-1 text-sm sm:text-base">Talent Pipeline</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Connect with emerging developers</p>
              </div>
            </div>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-sm sm:text-base">
              View Sponsorship Packages
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
