import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Calendar, 
  Target, 
  Zap,
  Clock,
  UserCheck,
  MessageSquare,
  Handshake,
  BarChart3,
  Globe,
  Star,
  Coffee,
  Monitor,
  MapPin,
  Eye,
  Settings,
  Play,
  Pause,
  Filter,
  Download
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

export function AIPersonalizationSection() {
  // Predictive attendance data
  const attendanceData = [
    { day: 'Mon', predicted: 1200, actual: 1150, confidence: 89 },
    { day: 'Tue', predicted: 1800, actual: 1750, confidence: 92 },
    { day: 'Wed', predicted: 2200, actual: null, confidence: 88 },
    { day: 'Thu', predicted: 1900, actual: null, confidence: 85 },
    { day: 'Fri', predicted: 1600, actual: null, confidence: 90 }
  ];

  // Smart matchmaking data
  const matchmakingLounge = [
    {
      id: 1,
      name: "Alex Chen",
      title: "AI Engineer",
      company: "TechCorp",
      interests: ["Machine Learning", "Computer Vision", "Startups"],
      goals: ["Mentorship", "Collaboration"],
      matchScore: 94,
      avatar: null,
      online: true,
      location: "San Francisco",
      experience: "5+ years"
    },
    {
      id: 2,
      name: "Sarah Kim",
      title: "Product Designer",
      company: "DesignStudio",
      interests: ["UX Research", "Design Systems", "Accessibility"],
      goals: ["Networking", "Learning"],
      matchScore: 91,
      avatar: null,
      online: true,
      location: "New York",
      experience: "3+ years"
    },
    {
      id: 3,
      name: "Mike Johnson",
      title: "Startup Founder",
      company: "GreenTech Solutions",
      interests: ["Sustainability", "IoT", "Climate Tech"],
      goals: ["Funding", "Partnerships"],
      matchScore: 87,
      avatar: null,
      online: false,
      location: "Austin",
      experience: "8+ years"
    }
  ];

  // Personalized agenda
  const personalizedAgenda = {
    morning: [
      {
        time: "9:00 AM",
        session: "AI in Climate Change",
        speaker: "Dr. Emily Watson",
        relevance: 95,
        duration: "45 min",
        type: "Keynote",
        location: "Main Hall"
      },
      {
        time: "10:00 AM",
        session: "Networking Coffee Break",
        relevance: 88,
        duration: "30 min",
        type: "Networking",
        location: "Lobby"
      }
    ],
    afternoon: [
      {
        time: "2:00 PM",
        session: "Machine Learning Workshop",
        speaker: "Alex Rodriguez",
        relevance: 92,
        duration: "90 min",
        type: "Workshop",
        location: "Room A"
      },
      {
        time: "4:00 PM",
        session: "Startup Pitch Competition",
        relevance: 78,
        duration: "60 min",
        type: "Competition",
        location: "Main Hall"
      }
    ]
  };

  // AI insights
  const aiInsights = [
    {
      title: "Peak Engagement Time",
      insight: "Your attendees are most active between 10-11 AM and 2-3 PM",
      impact: "High",
      action: "Schedule key sessions during these windows",
      icon: Clock,
      color: "text-blue-600"
    },
    {
      title: "Networking Opportunity",
      insight: "67% match rate for AI & Sustainability professionals",
      impact: "Medium",
      action: "Create dedicated networking space",
      icon: Handshake,
      color: "text-green-600"
    },
    {
      title: "Content Preference",
      insight: "Technical workshops have 40% higher engagement",
      impact: "High",
      action: "Increase hands-on session ratio",
      icon: Target,
      color: "text-purple-600"
    }
  ];

  const interestData = [
    { name: 'AI/ML', value: 35, color: '#3B82F6' },
    { name: 'Sustainability', value: 25, color: '#10B981' },
    { name: 'Blockchain', value: 20, color: '#8B5CF6' },
    { name: 'IoT', value: 15, color: '#F59E0B' },
    { name: 'Other', value: 5, color: '#EF4444' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI & Personalization Hub
          </h1>
          <p className="text-muted-foreground">Intelligent insights and personalized experiences powered by AI</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            AI Settings
          </Button>
          <Button>
            <Brain className="w-4 h-4 mr-2" />
            Train Model
          </Button>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="forecasting" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="forecasting" className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Predictive Forecasting</span>
          </TabsTrigger>
          <TabsTrigger value="agenda" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Smart Agenda Builder</span>
          </TabsTrigger>
          <TabsTrigger value="matchmaking" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Matchmaking Lounge</span>
          </TabsTrigger>
        </TabsList>

        {/* Predictive Forecasting */}
        <TabsContent value="forecasting" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Attendance Prediction Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Attendance Forecasting
                </CardTitle>
                <CardDescription>AI-powered predictions based on registration patterns and historical data</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#3B82F6" 
                      fill="#3B82F6" 
                      fillOpacity={0.3}
                      name="Predicted"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#10B981" 
                      fill="#10B981" 
                      fillOpacity={0.5}
                      name="Actual"
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      <span>Predicted</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span>Actual</span>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    89% Accuracy
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Peak Attendance</p>
                      <p className="text-2xl font-bold">2,200</p>
                      <p className="text-sm text-green-600">+15% vs last event</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Confidence Score</p>
                      <p className="text-2xl font-bold">89%</p>
                      <p className="text-sm text-blue-600">High accuracy</p>
                    </div>
                    <Brain className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">No-Show Rate</p>
                      <p className="text-2xl font-bold">12%</p>
                      <p className="text-sm text-orange-600">Industry avg: 18%</p>
                    </div>
                    <UserCheck className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* AI Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                AI-Generated Insights
              </CardTitle>
              <CardDescription>Smart recommendations to optimize your event</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {aiInsights.map((insight, index) => {
                  const Icon = insight.icon;
                  return (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center mb-3">
                        <Icon className={`w-5 h-5 mr-2 ${insight.color}`} />
                        <h4 className="font-semibold text-sm">{insight.title}</h4>
                        <Badge 
                          variant={insight.impact === 'High' ? 'default' : 'secondary'} 
                          className="ml-auto text-xs"
                        >
                          {insight.impact}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{insight.insight}</p>
                      <Button size="sm" variant="outline" className="w-full">
                        {insight.action}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Smart Agenda Builder */}
        <TabsContent value="agenda" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Personalized Schedule */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Your Personalized Agenda
                </CardTitle>
                <CardDescription>AI-curated schedule based on your interests and availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Morning Sessions */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Morning Sessions
                  </h4>
                  <div className="space-y-3">
                    {personalizedAgenda.morning.map((session, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm font-medium">{session.time}</span>
                            <Badge variant="outline" className="text-xs">{session.type}</Badge>
                            <Badge className="text-xs bg-green-100 text-green-800">
                              {session.relevance}% match
                            </Badge>
                          </div>
                          <h5 className="font-semibold">{session.session}</h5>
                          {session.speaker && (
                            <p className="text-sm text-muted-foreground">by {session.speaker}</p>
                          )}
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            {session.duration}
                            <MapPin className="w-3 h-3 ml-3 mr-1" />
                            {session.location}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm">
                            Add
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Afternoon Sessions */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Afternoon Sessions
                  </h4>
                  <div className="space-y-3">
                    {personalizedAgenda.afternoon.map((session, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm font-medium">{session.time}</span>
                            <Badge variant="outline" className="text-xs">{session.type}</Badge>
                            <Badge className="text-xs bg-blue-100 text-blue-800">
                              {session.relevance}% match
                            </Badge>
                          </div>
                          <h5 className="font-semibold">{session.session}</h5>
                          {session.speaker && (
                            <p className="text-sm text-muted-foreground">by {session.speaker}</p>
                          )}
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            {session.duration}
                            <MapPin className="w-3 h-3 ml-3 mr-1" />
                            {session.location}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm">
                            Add
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interest Analysis */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Interest Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={interestData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {interestData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {interestData.map((item, index) => (
                      <div key={index} className="flex items-center text-xs">
                        <div 
                          className="w-3 h-3 rounded-full mr-2" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Brain className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <h4 className="font-semibold text-sm mb-1">Smart Recommendations</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    AI analyzed 1,200+ attendee profiles to create your agenda
                  </p>
                  <Button size="sm" className="w-full">
                    <Download className="w-3 h-3 mr-1" />
                    Export Schedule
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Matchmaking Lounge */}
        <TabsContent value="matchmaking" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Handshake className="w-5 h-5 mr-2" />
                Smart Matchmaking Lounge
              </CardTitle>
              <CardDescription>Connect with like-minded professionals based on AI matching</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchmakingLounge.map((person) => (
                  <Card key={person.id} className="hover:shadow-lg transition-all duration-200">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={person.avatar} alt={person.name} />
                              <AvatarFallback>{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                              person.online ? 'bg-green-500' : 'bg-gray-400'
                            }`}></div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">{person.name}</h4>
                            <p className="text-xs text-muted-foreground">{person.title}</p>
                            <p className="text-xs text-muted-foreground">{person.company}</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {person.matchScore}% match
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-medium mb-1">Interests</p>
                          <div className="flex flex-wrap gap-1">
                            {person.interests.slice(0, 2).map((interest) => (
                              <Badge key={interest} variant="secondary" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                            {person.interests.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{person.interests.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-medium mb-1">Goals</p>
                          <div className="flex flex-wrap gap-1">
                            {person.goals.map((goal) => (
                              <Badge key={goal} variant="outline" className="text-xs">
                                {goal}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {person.location}
                          </div>
                          <span>{person.experience}</span>
                        </div>

                        <div className="flex space-x-2 pt-2 border-t">
                          <Button size="sm" className="flex-1">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Connect
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            Profile
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Button>
                  <Users className="w-4 h-4 mr-2" />
                  Discover More Matches
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}