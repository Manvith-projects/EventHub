import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Star, 
  Edit3, 
  Copy, 
  Trash2, 
  MoreHorizontal,
  Play,
  Pause,
  Eye,
  MessageSquare,
  TrendingUp,
  Clock,
  Award,
  Search,
  Filter,
  Download,
  Settings
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export function MyEventsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const events = {
    active: [
      {
        id: 1,
        title: "AI Innovation Hackathon 2025",
        description: "48-hour hackathon focusing on AI solutions for climate change",
        image: "https://images.unsplash.com/photo-1638202677704-b74690bb8fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWNrYXRob24lMjBjb2RpbmclMjB0ZWFtd29ya3xlbnwxfHx8fDE3NTc1MTU3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        status: "Live",
        date: "Mar 15-17, 2025",
        location: "San Francisco, CA",
        registered: 1240,
        capacity: 2000,
        rating: 4.8,
        category: "Hackathon",
        revenue: "$2,400",
        engagement: 85,
        created: "Feb 1, 2025"
      },
      {
        id: 2,
        title: "Web3 Developer Conference",
        description: "Exploring the future of decentralized applications and blockchain technology",
        image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25mZXJlbmNlJTIwZXZlbnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzUyMjM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        status: "Registration Open",
        date: "Apr 22-24, 2025",
        location: "Virtual + NYC",
        registered: 856,
        capacity: 1500,
        rating: 4.9,
        category: "Conference",
        revenue: "$4,280",
        engagement: 72,
        created: "Jan 15, 2025"
      }
    ],
    draft: [
      {
        id: 3,
        title: "Machine Learning Workshop Series",
        description: "Hands-on workshop covering fundamental ML concepts and practical implementations",
        image: null,
        status: "Draft",
        date: "TBD",
        location: "TBD",
        registered: 0,
        capacity: 100,
        rating: 0,
        category: "Workshop",
        revenue: "$0",
        engagement: 0,
        created: "Mar 1, 2025"
      }
    ],
    completed: [
      {
        id: 4,
        title: "Design Thinking Bootcamp",
        description: "Intensive 3-day program on human-centered design methodology",
        image: "https://images.unsplash.com/photo-1563807893646-b6598a2b6fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdGFydHVwJTIwcGl0Y2glMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NTc1MjIzOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        status: "Completed",
        date: "Feb 15-17, 2025",
        location: "Austin, TX",
        registered: 150,
        capacity: 200,
        rating: 4.7,
        category: "Workshop",
        revenue: "$1,500",
        engagement: 94,
        created: "Jan 5, 2025"
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-500 text-white';
      case 'Registration Open': return 'bg-blue-500 text-white';
      case 'Draft': return 'bg-gray-500 text-white';
      case 'Completed': return 'bg-purple-500 text-white';
      case 'Cancelled': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const EventCard = ({ event }: { event: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200">
      <div className="relative">
        {event.image ? (
          <ImageWithFallback
            src={event.image}
            alt={event.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 to-purple-900 flex items-center justify-center">
            <Calendar className="w-12 h-12 text-blue-500" />
          </div>
        )}
        <Badge className={`absolute top-3 left-3 ${getStatusColor(event.status)}`}>
          {event.status}
        </Badge>
        <div className="absolute top-3 right-3 flex space-x-1">
          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
            <Eye className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg line-clamp-1">{event.title}</CardTitle>
            <CardDescription className="text-sm mt-1 line-clamp-2">
              {event.description}
            </CardDescription>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-3">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {event.date}
          </div>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {event.location}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress and Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>Registration Progress</span>
            <span>{event.registered}/{event.capacity}</span>
          </div>
          <Progress value={(event.registered / event.capacity) * 100} className="h-2" />
          
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="font-semibold">{event.rating}</span>
              </div>
              <p className="text-muted-foreground text-xs">Rating</p>
            </div>
            <div className="text-center">
              <div className="font-semibold text-green-600">{event.revenue}</div>
              <p className="text-muted-foreground text-xs">Revenue</p>
            </div>
            <div className="text-center">
              <div className="font-semibold">{event.engagement}%</div>
              <p className="text-muted-foreground text-xs">Engagement</p>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex space-x-2">
            <Button size="sm" variant="outline">
              <Edit3 className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button size="sm" variant="outline">
              <Copy className="w-4 h-4 mr-1" />
              Clone
            </Button>
          </div>
          <div className="flex space-x-2">
            {event.status === 'Live' && (
              <Button size="sm" variant="outline">
                <MessageSquare className="w-4 h-4 mr-1" />
                Chat
              </Button>
            )}
            <Button size="sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              Analytics
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Events</h1>
          <p className="text-muted-foreground">Manage and track all your events</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <Calendar className="w-4 h-4 mr-2" />
            Create Event
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Events Tabs */}
      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active" className="flex items-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Active ({events.active.length})</span>
          </TabsTrigger>
          <TabsTrigger value="draft" className="flex items-center space-x-2">
            <Edit3 className="w-4 h-4" />
            <span>Drafts ({events.draft.length})</span>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center space-x-2">
            <Award className="w-4 h-4" />
            <span>Completed ({events.completed.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.active.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="draft" className="space-y-6">
          {events.draft.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.draft.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <Edit3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No drafts yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start creating an event and save it as a draft to continue later.
                </p>
                <Button>
                  <Calendar className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.completed.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">24</h3>
            <p className="text-sm text-muted-foreground">Total Events</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">3,246</h3>
            <p className="text-sm text-muted-foreground">Total Registrations</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">4.8</h3>
            <p className="text-sm text-muted-foreground">Avg Rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">$8,180</h3>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}