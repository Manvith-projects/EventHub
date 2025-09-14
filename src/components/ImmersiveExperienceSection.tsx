import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { 
  Headphones, 
  Play, 
  Eye, 
  Trophy, 
  Star,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Users,
  Zap,
  Monitor,
  Camera,
  Mic,
  Volume2,
  Settings,
  Target,
  Award,
  Clock,
  TrendingUp,
  Smile,
  Frown,
  Meh,
  Heart,
  Share2,
  Download
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export function ImmersiveExperienceSection() {
  const [isVRMode, setIsVRMode] = useState(false);
  const [sentimentFilter, setSentimentFilter] = useState("all");

  // AR/VR Preview data
  const vrPreviews = [
    {
      id: 1,
      name: "Main Conference Hall",
      description: "360° view of the main auditorium with 2000-seat capacity",
      image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25mZXJlbmNlJTIwZXZlbnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzUyMjM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "360° Tour",
      duration: "3 min",
      viewers: 1250
    },
    {
      id: 2,
      name: "Innovation Expo",
      description: "Interactive showcase of cutting-edge technology booths",
      image: "https://images.unsplash.com/photo-1638202677704-b74690bb8fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhodyUyMGNvbmZlcmVuY2UlMjBleGhpYml0aW9ufGVufDF8fHx8MTc1NzUyMjM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "AR Experience",
      duration: "5 min",
      viewers: 890
    },
    {
      id: 3,
      name: "Networking Lounge",
      description: "Virtual networking space with spatial audio",
      image: "https://images.unsplash.com/photo-1750768145390-f0ad18d3e65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwY29uZmVyZW5jZSUyMG9ubGluZSUyMG1lZXRpbmd8ZW58MXx8fHwxNzU3NTIyMzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "VR Social",
      duration: "Open",
      viewers: 432
    }
  ];

  // Gamification leaderboard
  const leaderboard = [
    { rank: 1, name: "Alex Chen", points: 2850, badges: 12, level: "Expert", avatar: null },
    { rank: 2, name: "Sarah Kim", points: 2640, badges: 10, level: "Expert", avatar: null },
    { rank: 3, name: "Mike Johnson", points: 2410, badges: 9, level: "Advanced", avatar: null },
    { rank: 4, name: "Emma Davis", points: 2180, badges: 8, level: "Advanced", avatar: null },
    { rank: 5, name: "You", points: 1950, badges: 7, level: "Intermediate", avatar: null, isCurrentUser: true }
  ];

  // Live polling data
  const currentPoll = {
    question: "Which AI technology will have the biggest impact in 2025?",
    options: [
      { text: "Large Language Models", votes: 425, percentage: 35 },
      { text: "Computer Vision", votes: 365, percentage: 30 },
      { text: "Robotics & Automation", votes: 245, percentage: 20 },
      { text: "Quantum ML", votes: 183, percentage: 15 }
    ],
    totalVotes: 1218,
    timeLeft: 45
  };

  // Sentiment analysis data
  const sentimentData = [
    { time: '10:00', positive: 85, neutral: 12, negative: 3 },
    { time: '10:15', positive: 88, neutral: 10, negative: 2 },
    { time: '10:30', positive: 92, neutral: 7, negative: 1 },
    { time: '10:45', positive: 89, neutral: 9, negative: 2 },
    { time: '11:00', positive: 94, neutral: 5, negative: 1 }
  ];

  const badges = [
    { name: "Early Bird", icon: "🐦", description: "First 100 registrants", earned: true },
    { name: "Networker", icon: "🤝", description: "Connect with 10 people", earned: true },
    { name: "Knowledge Seeker", icon: "📚", description: "Attend 5 sessions", earned: true },
    { name: "Innovator", icon: "💡", description: "Submit project", earned: false },
    { name: "Mentor", icon: "🎯", description: "Help 3 participants", earned: false },
    { name: "Speaker", icon: "🎤", description: "Give a presentation", earned: false }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return `#${rank}`;
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-4 h-4 text-green-500" />;
      case 'neutral': return <Meh className="w-4 h-4 text-yellow-500" />;
      case 'negative': return <Frown className="w-4 h-4 text-red-500" />;
      default: return <Heart className="w-4 h-4 text-pink-500" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Immersive Experience Hub
          </h1>
          <p className="text-muted-foreground">AR/VR previews, gamification, and real-time engagement</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Experience Settings
          </Button>
          <Button>
            <Headphones className="w-4 h-4 mr-2" />
            Enter VR Mode
          </Button>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="ar-vr" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="ar-vr" className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>AR/VR Previews</span>
          </TabsTrigger>
          <TabsTrigger value="gamification" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>Gamification</span>
          </TabsTrigger>
          <TabsTrigger value="live-engagement" className="flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Live Engagement</span>
          </TabsTrigger>
        </TabsList>

        {/* AR/VR Previews */}
        <TabsContent value="ar-vr" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* VR Previews */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Virtual Event Previews
                </CardTitle>
                <CardDescription>Explore event spaces in 360° before attending</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {vrPreviews.map((preview) => (
                  <div key={preview.id} className="flex items-center p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="relative mr-4">
                      <ImageWithFallback
                        src={preview.image}
                        alt={preview.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold">{preview.name}</h4>
                        <Badge variant="outline" className="text-xs">{preview.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{preview.description}</p>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {preview.duration}
                        <Users className="w-3 h-3 ml-3 mr-1" />
                        {preview.viewers} viewers
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                      <Button size="sm">
                        <Headphones className="w-3 h-3 mr-1" />
                        Enter VR
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* VR Controls */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">VR Experience Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="vr-mode">VR Mode</Label>
                    <Switch
                      id="vr-mode"
                      checked={isVRMode}
                      onCheckedChange={setIsVRMode}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Audio Volume</Label>
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4" />
                      <Slider defaultValue={[75]} max={100} step={1} className="flex-1" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Movement Speed</Label>
                    <Slider defaultValue={[50]} max={100} step={1} />
                  </div>

                  <Button className="w-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Take Screenshot
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Monitor className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <h4 className="font-semibold text-sm mb-1">System Requirements</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    WebXR compatible browser required for full VR experience
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    Check Compatibility
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Gamification */}
        <TabsContent value="gamification" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Leaderboard */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="w-5 h-5 mr-2" />
                  Global Leaderboard
                </CardTitle>
                <CardDescription>Top participants ranked by engagement and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((participant) => (
                    <div 
                      key={participant.rank} 
                      className={`flex items-center p-3 rounded-lg ${
                        participant.isCurrentUser 
                          ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200' 
                          : 'bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 flex items-center justify-center font-bold text-lg">
                          {getRankIcon(participant.rank)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold">{participant.name}</h4>
                            {participant.isCurrentUser && (
                              <Badge className="text-xs">You</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">Level: {participant.level}</p>
                        </div>
                      </div>
                      <div className="ml-auto flex items-center space-x-4 text-sm">
                        <div className="text-center">
                          <p className="font-semibold">{participant.points}</p>
                          <p className="text-muted-foreground text-xs">Points</p>
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{participant.badges}</p>
                          <p className="text-muted-foreground text-xs">Badges</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievement Badges */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Achievement Badges</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {badges.map((badge, index) => (
                      <div 
                        key={index} 
                        className={`p-3 rounded-lg border text-center ${
                          badge.earned 
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-200' 
                            : 'bg-gray-50 dark:bg-gray-900/20 border-gray-200 opacity-60'
                        }`}
                      >
                        <div className="text-2xl mb-1">{badge.icon}</div>
                        <h4 className="font-semibold text-xs">{badge.name}</h4>
                        <p className="text-xs text-muted-foreground">{badge.description}</p>
                        {badge.earned && (
                          <Badge className="mt-2 text-xs bg-green-100 text-green-800">
                            Earned
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                  <h4 className="font-semibold text-sm mb-1">Daily Challenge</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Attend 3 sessions today to earn 500 bonus points
                  </p>
                  <Progress value={66} className="mb-3" />
                  <p className="text-xs text-muted-foreground">2/3 completed</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Live Engagement */}
        <TabsContent value="live-engagement" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Live Polling */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Live Polling & Q&A
                </CardTitle>
                <CardDescription>Real-time audience engagement and feedback</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Poll */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">{currentPoll.question}</h4>
                    <Badge className="bg-red-100 text-red-800">
                      {currentPoll.timeLeft}s left
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {currentPoll.options.map((option, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>{option.text}</span>
                          <span className="font-semibold">{option.percentage}%</span>
                        </div>
                        <Progress value={option.percentage} className="h-2" />
                        <p className="text-xs text-muted-foreground">{option.votes} votes</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      Total votes: {currentPoll.totalVotes}
                    </p>
                    <Button size="sm">
                      <ThumbsUp className="w-3 h-3 mr-1" />
                      Vote
                    </Button>
                  </div>
                </div>

                {/* Sentiment Analysis */}
                <div>
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Real-time Sentiment Analysis
                  </h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={sentimentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="positive" 
                        stackId="1"
                        stroke="#10B981" 
                        fill="#10B981" 
                        name="Positive"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="neutral" 
                        stackId="1"
                        stroke="#F59E0B" 
                        fill="#F59E0B" 
                        name="Neutral"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="negative" 
                        stackId="1"
                        stroke="#EF4444" 
                        fill="#EF4444" 
                        name="Negative"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Engagement Stats */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Live Viewers</p>
                      <p className="text-2xl font-bold">2,847</p>
                      <p className="text-sm text-green-600">+12% vs last session</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Engagement Rate</p>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-sm text-green-600">Excellent</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Questions Asked</p>
                      <p className="text-2xl font-bold">156</p>
                      <p className="text-sm text-blue-600">+23 in last 10 min</p>
                    </div>
                    <MessageSquare className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <h4 className="font-semibold text-sm mb-1">Energy Level</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Audience energy is at peak level!
                  </p>
                  <Progress value={94} className="mb-2" />
                  <p className="text-xs text-green-600">94% - Highly Engaged</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Live Chat/Reactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Live Reactions & Chat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Quick Reactions</h4>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { emoji: "👍", count: 234, label: "Like" },
                      { emoji: "❤️", count: 189, label: "Love" },
                      { emoji: "🤔", count: 87, label: "Think" },
                      { emoji: "🎉", count: 156, label: "Celebrate" }
                    ].map((reaction, index) => (
                      <Button 
                        key={index}
                        variant="outline" 
                        className="flex flex-col h-16 hover:scale-105 transition-transform"
                      >
                        <span className="text-2xl">{reaction.emoji}</span>
                        <span className="text-xs">{reaction.count}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Recent Comments</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {[
                      { user: "Alex Chen", message: "Great insights on AI ethics!", time: "2m ago" },
                      { user: "Sarah Kim", message: "Can you share the slide deck?", time: "3m ago" },
                      { user: "Mike Johnson", message: "This is revolutionary! 🚀", time: "5m ago" },
                      { user: "Emma Davis", message: "How does this scale?", time: "7m ago" }
                    ].map((comment, index) => (
                      <div key={index} className="p-2 bg-muted/50 rounded text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{comment.user}</span>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p>{comment.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}