import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Trophy, Code, Heart, Zap } from "lucide-react"

export function EventInfo() {
  const eventCards = [
    {
      icon: Calendar,
      title: "Schedule",
      description: "Week-long celebration with daily challenges and workshops",
      content: [
        "Daily coding challenges",
        "Live workshops & tutorials",
        "Community showcase events",
        "Mentorship sessions",
      ],
    },
    {
      icon: Users,
      title: "How to Participate",
      description: "Multiple ways to get involved, regardless of skill level",
      content: [
        "Make your first pull request",
        "Join a project team",
        "Attend virtual workshops",
        "Share your coding journey",
      ],
    },
    {
      icon: Trophy,
      title: "Prizes & Recognition",
      description: "Celebrate achievements and contributions",
      content: [
        "Digital badges for milestones",
        "Swag packages for contributors",
        "Featured project spotlights",
        "Community recognition awards",
      ],
    },
    {
      icon: Code,
      title: "Latest News",
      description: "Stay updated with event announcements",
      content: [
        "Registration opens February 1st",
        "500+ participating projects",
        "New beginner-friendly tracks",
        "Special accessibility focus",
      ],
    },
  ]

  return (
    <section id="events" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Everything You Need to Know</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
            From first-time contributors to seasoned maintainers, there's something for everyone
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {eventCards.map((card, index) => (
            <Card key={index} className="border-border hover:border-accent/50 transition-colors group">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <card.icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">{card.title}</CardTitle>
                </div>
                <CardDescription className="text-sm">{card.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {card.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-card rounded-lg p-4 sm:p-6 md:p-8 border border-border">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                <Heart className="h-4 w-4 text-accent flex-shrink-0" />
                Do I need coding experience?
              </h4>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4 leading-relaxed">
                Not at all! We have beginner-friendly projects and mentors ready to help you make your first
                contribution.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                <Zap className="h-4 w-4 text-accent flex-shrink-0" />
                How do I get started?
              </h4>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4 leading-relaxed">
                Register when applications open, browse our curated project list, and join our Discord community for
                support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
