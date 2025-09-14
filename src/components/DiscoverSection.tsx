import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Calendar, MapPin, Users, Clock, Star, TrendingUp, Zap, Target } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface DiscoverSectionProps {
  onViewChange: (view: string) => void;
}

export function DiscoverSection({ onViewChange }: DiscoverSectionProps) {
  const featuredEvents = [
    {
      id: 1,
      title: "AI Innovation Hackathon 2025",
      description: "48-hour hackathon focusing on AI solutions for climate change",
      image: "https://images.unsplash.com/photo-1638202677704-b74690bb8fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWNrYXRob24lMjBjb2RpbmclMjB0ZWFtd29ya3xlbnwxfHx8fDE3NTc1MTU3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "Mar 15-17, 2025",
      location: "San Francisco, CA",
      participants: 1240,
      prize: "$50,000",
      tags: ["AI", "Hackathon", "Climate"],
      type: "hackathon",
      difficulty: "Intermediate",
      organizer: "TechForGood",
      registered: 1240,
      capacity: 2000,
      rating: 4.8
    },
    {
      id: 2,
      title: "Global Tech Conference 2025",
      description: "Leading conference on emerging technologies and digital transformation",
      image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25mZXJlbmNlJTIwZXZlbnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzUyMjM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "Apr 22-24, 2025",
      location: "Virtual + NYC",
      participants: 3500,
      prize: "Networking",
      tags: ["Conference", "Tech", "Networking"],
      type: "conference",
      difficulty: "All Levels",
      organizer: "TechWorld",
      registered: 3500,
      capacity: 5000,
      rating: 4.9
    },
    {
      id: 3,
      title: "Startup Pitch Battle",
      description: "Early-stage startups compete for funding and mentorship opportunities",
      image: "https://images.unsplash.com/photo-1563807893646-b6598a2b6fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdGFydHVwJTIwcGl0Y2glMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NTc1MjIzOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "May 10, 2025",
      location: "Austin, TX",
      participants: 150,
      prize: "$100,000",
      tags: ["Startup", "Pitch", "Funding"],
      type: "competition",
      difficulty: "Advanced",
      organizer: "VentureHub",
      registered: 150,
      capacity: 200,
      rating: 4.7
    }
  ];

  const categories = [
    { name: "Hackathons", icon: Zap, count: 45, color: "bg-blue-500" },
    { name: "Conferences", icon: Users, count: 23, color: "bg-green-500" },
    { name: "Competitions", icon: Target, count: 18, color: "bg-purple-500" },
    { name: "Webinars", icon: Calendar, count: 67, color: "bg-orange-500" }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white p-8 md:p-12">
        <div className="relative z-10">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              <TrendingUp className="w-4 h-4 mr-2" />
              Next-Generation Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Discover Amazing{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                Events
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Join hackathons, conferences, and competitions that shape the future of technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-purple-600 hover:bg-white/90"
                onClick={() => onViewChange("create")}
              >
                <Zap className="w-5 h-5 mr-2" />
                Create Event
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10"
              >
                Explore Events
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1750768145390-f0ad18d3e65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwY29uZmVyZW5jZSUyMG9ubGluZSUyMG1lZXRpbmd8ZW58MXx8fHwxNzU3NTIyMzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Virtual conference"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.name} 
                className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} events</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Events */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Events</h2>
          <Button variant="outline">View All</Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
              <div className="relative">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <Badge 
                  className="absolute top-3 left-3 bg-black/70 text-white"
                >
                  {event.type}
                </Badge>
                <Badge 
                  className="absolute top-3 right-3 bg-green-500 text-white"
                >
                  <Star className="w-3 h-3 mr-1" />
                  {event.rating}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg line-clamp-2">{event.title}</CardTitle>
                    <CardDescription className="text-sm mt-2 line-clamp-2">
                      {event.description}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {event.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {event.location}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{event.registered}/{event.capacity}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {event.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Prize: <span className="font-semibold text-foreground">{event.prize}</span>
                  </div>
                  <Button size="sm">Register</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI-Powered Recommendations</h2>
            <p className="text-muted-foreground">Events tailored to your interests and skills</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center mb-2">
                <Badge className="bg-blue-100 text-blue-800 mr-2">97% Match</Badge>
                <Star className="w-4 h-4 text-yellow-500" />
              </div>
              <h4 className="font-semibold">Web3 Dev Bootcamp</h4>
              <p className="text-sm text-muted-foreground">Perfect for your JavaScript skills</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center mb-2">
                <Badge className="bg-purple-100 text-purple-800 mr-2">94% Match</Badge>
                <Star className="w-4 h-4 text-yellow-500" />
              </div>
              <h4 className="font-semibold">Design Thinking Workshop</h4>
              <p className="text-sm text-muted-foreground">Based on your UX interests</p>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center mb-2">
                <Badge className="bg-green-100 text-green-800 mr-2">91% Match</Badge>
                <Star className="w-4 h-4 text-yellow-500" />
              </div>
              <h4 className="font-semibold">ML Research Summit</h4>
              <p className="text-sm text-muted-foreground">Matches your Python expertise</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}