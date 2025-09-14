import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { 
  Leaf, 
  Globe, 
  Zap,
  Car,
  Utensils,
  Recycle,
  TreePine,
  Droplets,
  Wind,
  Sun,
  Languages,
  Accessibility,
  Volume2,
  Eye,
  Monitor,
  Users,
  Video,
  Mic,
  MessageSquare,
  Calendar,
  MapPin,
  Clock,
  Target,
  Award,
  TrendingDown,
  BarChart3,
  Settings,
  Download,
  Share2,
  Plus
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { useState } from "react";

export function SustainabilitySection() {
  const [isLiveCaptions, setIsLiveCaptions] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [accessibilityMode, setAccessibilityMode] = useState(false);

  // Carbon footprint data
  const carbonData = [
    { category: 'Travel', emissions: 450, percentage: 45, color: '#EF4444' },
    { category: 'Venue Energy', emissions: 280, percentage: 28, color: '#F59E0B' },
    { category: 'Catering', emissions: 150, percentage: 15, color: '#10B981' },
    { category: 'Materials', emissions: 80, percentage: 8, color: '#3B82F6' },
    { category: 'Digital Infrastructure', emissions: 40, percentage: 4, color: '#8B5CF6' }
  ];

  // Sustainability metrics over time
  const sustainabilityTrends = [
    { month: 'Jan', carbonFootprint: 1200, offset: 800, renewable: 60, waste: 150 },
    { month: 'Feb', carbonFootprint: 1050, offset: 950, renewable: 70, waste: 120 },
    { month: 'Mar', carbonFootprint: 900, offset: 1100, renewable: 80, waste: 95 },
    { month: 'Apr', carbonFootprint: 750, offset: 1200, renewable: 85, waste: 80 },
    { month: 'May', carbonFootprint: 600, offset: 1300, renewable: 90, waste: 65 },
    { month: 'Jun', carbonFootprint: 500, offset: 1400, renewable: 95, waste: 50 }
  ];

  // Green alternatives
  const greenAlternatives = [
    {
      category: "Transportation",
      current: "Individual flights",
      alternative: "Group charter flights",
      savings: "35% CO2 reduction",
      cost: "+$45 per person",
      icon: Car,
      feasibility: 85
    },
    {
      category: "Catering",
      current: "Mixed menu",
      alternative: "Plant-based options",
      savings: "60% CO2 reduction",
      cost: "-$12 per person",
      icon: Utensils,
      feasibility: 92
    },
    {
      category: "Materials",
      current: "Print materials",
      alternative: "Digital-only",
      savings: "80% CO2 reduction",
      cost: "-$8 per person",
      icon: Recycle,
      feasibility: 95
    },
    {
      category: "Energy",
      current: "Grid electricity",
      alternative: "100% renewable",
      savings: "70% CO2 reduction",
      cost: "+$3 per person",
      icon: Sun,
      feasibility: 78
    }
  ];

  // Accessibility features
  const accessibilityFeatures = [
    {
      feature: "Live Captions",
      description: "Real-time speech-to-text for all sessions",
      enabled: true,
      languages: 25,
      accuracy: 97
    },
    {
      feature: "Sign Language",
      description: "Professional interpreters available",
      enabled: true,
      languages: 8,
      accuracy: 100
    },
    {
      feature: "Audio Descriptions",
      description: "Detailed descriptions for visual content",
      enabled: false,
      languages: 12,
      accuracy: 95
    },
    {
      feature: "High Contrast Mode",
      description: "Enhanced visibility for visual impairments",
      enabled: true,
      languages: 1,
      accuracy: 100
    }
  ];

  // Live session data
  const liveSessionData = {
    totalAttendees: 2847,
    virtualAttendees: 1925,
    inPersonAttendees: 922,
    captionsActive: 2156,
    languagesUsed: 15,
    accessibilityUsers: 234
  };

  const languages = [
    "English", "Spanish", "French", "German", "Japanese", 
    "Mandarin", "Portuguese", "Italian", "Korean", "Arabic"
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Sustainability & Accessibility Hub
          </h1>
          <p className="text-muted-foreground">Carbon tracking, green alternatives, and inclusive experiences</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Impact Report
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Carbon Footprint</p>
                <p className="text-2xl font-bold">500 tCO₂</p>
                <p className="text-sm text-green-600">-58% vs last event</p>
              </div>
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Carbon Offset</p>
                <p className="text-2xl font-bold">1,400 tCO₂</p>
                <p className="text-sm text-blue-600">+75% compensation</p>
              </div>
              <TreePine className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Renewable Energy</p>
                <p className="text-2xl font-bold">95%</p>
                <p className="text-sm text-yellow-600">Solar + Wind</p>
              </div>
              <Sun className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Waste Diverted</p>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-sm text-purple-600">From landfill</p>
              </div>
              <Recycle className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="carbon-tracking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="carbon-tracking" className="flex items-center space-x-2">
            <Leaf className="w-4 h-4" />
            <span>Carbon Tracking</span>
          </TabsTrigger>
          <TabsTrigger value="accessibility" className="flex items-center space-x-2">
            <Accessibility className="w-4 h-4" />
            <span>Accessibility</span>
          </TabsTrigger>
          <TabsTrigger value="hybrid-tools" className="flex items-center space-x-2">
            <Globe className="w-4 h-4" />
            <span>Hybrid Tools</span>
          </TabsTrigger>
        </TabsList>

        {/* Carbon Tracking */}
        <TabsContent value="carbon-tracking" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Carbon Footprint Breakdown */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Carbon Footprint Analysis
                </CardTitle>
                <CardDescription>Real-time tracking of environmental impact across all event activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Pie Chart */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <svg width="200" height="200" viewBox="0 0 200 200">
                      {carbonData.map((item, index) => {
                        let startAngle = 0;
                        for (let i = 0; i < index; i++) {
                          startAngle += (carbonData[i].percentage * 3.6);
                        }
                        const endAngle = startAngle + (item.percentage * 3.6);
                        const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                        const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                        const x2 = 100 + 80 * Math.cos((endAngle - 90) * Math.PI / 180);
                        const y2 = 100 + 80 * Math.sin((endAngle - 90) * Math.PI / 180);
                        const largeArcFlag = item.percentage > 50 ? 1 : 0;
                        
                        return (
                          <path
                            key={index}
                            d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                            fill={item.color}
                          />
                        );
                      })}
                      <circle cx="100" cy="100" r="40" fill="white" />
                      <text x="100" y="95" textAnchor="middle" className="text-sm font-bold">Total</text>
                      <text x="100" y="110" textAnchor="middle" className="text-xs">1,000 tCO₂</text>
                    </svg>
                  </div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-3">
                  {carbonData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.category}</p>
                        <p className="text-xs text-muted-foreground">{item.emissions} tCO₂ ({item.percentage}%)</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trends Chart */}
                <div>
                  <h4 className="font-semibold mb-3">Sustainability Trends</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={sustainabilityTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="carbonFootprint" stroke="#EF4444" name="Carbon Footprint" />
                      <Line type="monotone" dataKey="offset" stroke="#10B981" name="Carbon Offset" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Green Alternatives */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    AI Green Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {greenAlternatives.map((alt, index) => {
                    const Icon = alt.icon;
                    return (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center mb-2">
                          <Icon className="w-4 h-4 mr-2 text-green-600" />
                          <h4 className="font-semibold text-sm">{alt.category}</h4>
                          <Badge 
                            className="ml-auto text-xs"
                            variant={alt.feasibility > 80 ? "default" : "secondary"}
                          >
                            {alt.feasibility}% feasible
                          </Badge>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="text-muted-foreground">Current: </span>
                            <span>{alt.current}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Alternative: </span>
                            <span className="text-green-600">{alt.alternative}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-green-600">{alt.savings}</span>
                            <span className={alt.cost.startsWith('+') ? 'text-red-600' : 'text-green-600'}>
                              {alt.cost}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full mt-2">
                          Apply Suggestion
                        </Button>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Accessibility */}
        <TabsContent value="accessibility" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Live Accessibility Features */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Accessibility className="w-5 h-5 mr-2" />
                  Live Accessibility Features
                </CardTitle>
                <CardDescription>Real-time captions, translations, and inclusive tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Live Captions Control */}
                <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold">Live Captions</h4>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <Switch checked={isLiveCaptions} onCheckedChange={setIsLiveCaptions} />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <p className="font-semibold">{liveSessionData.captionsActive}</p>
                      <p className="text-muted-foreground">Users with captions</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">{liveSessionData.languagesUsed}</p>
                      <p className="text-muted-foreground">Languages active</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">97%</p>
                      <p className="text-muted-foreground">Accuracy</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Label className="text-sm">Caption Language</Label>
                    <select 
                      className="w-full mt-1 p-2 border rounded text-sm"
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                    >
                      {languages.map((lang) => (
                        <option key={lang} value={lang}>{lang}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Accessibility Features List */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Accessibility Features</h4>
                  {accessibilityFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h5 className="font-medium text-sm">{feature.feature}</h5>
                          <Badge 
                            variant={feature.enabled ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {feature.enabled ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs">
                          <span>{feature.languages} languages</span>
                          <span>{feature.accuracy}% accuracy</span>
                        </div>
                      </div>
                      <Switch checked={feature.enabled} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Accessibility Stats */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Live Session Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold">{liveSessionData.totalAttendees}</p>
                    <p className="text-sm text-muted-foreground">Total attendees</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Monitor className="w-6 h-6 mx-auto mb-1 text-green-600" />
                      <p className="font-semibold">{liveSessionData.virtualAttendees}</p>
                      <p className="text-xs text-muted-foreground">Virtual</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <MapPin className="w-6 h-6 mx-auto mb-1 text-purple-600" />
                      <p className="font-semibold">{liveSessionData.inPersonAttendees}</p>
                      <p className="text-xs text-muted-foreground">In-person</p>
                    </div>
                  </div>

                  <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <Accessibility className="w-6 h-6 mx-auto mb-1 text-orange-600" />
                    <p className="font-semibold">{liveSessionData.accessibilityUsers}</p>
                    <p className="text-xs text-muted-foreground">Using accessibility features</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Languages className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <h4 className="font-semibold text-sm mb-1">AI Translation</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Real-time translation to 25+ languages
                  </p>
                  <Button size="sm" className="w-full">
                    Configure Languages
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Hybrid Tools */}
        <TabsContent value="hybrid-tools" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Hybrid Experience Control */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  Hybrid Event Management
                </CardTitle>
                <CardDescription>Seamless integration of virtual and in-person experiences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Live Streaming Controls */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold flex items-center">
                      <Video className="w-4 h-4 mr-2" />
                      Live Streaming
                    </h4>
                    <Badge className="bg-red-100 text-red-800">Live</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                    <div className="text-center">
                      <p className="font-semibold">1,925</p>
                      <p className="text-muted-foreground">Viewers</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">4K</p>
                      <p className="text-muted-foreground">Quality</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">99.8%</p>
                      <p className="text-muted-foreground">Uptime</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Mic className="w-3 h-3 mr-1" />
                      Audio Settings
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Video className="w-3 h-3 mr-1" />
                      Camera Controls
                    </Button>
                  </div>
                </div>

                {/* Breakout Rooms */}
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    Virtual Breakout Rooms
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "AI Discussion", participants: 45, status: "Active" },
                      { name: "Startup Networking", participants: 38, status: "Active" },
                      { name: "Tech Mentorship", participants: 22, status: "Active" },
                      { name: "Innovation Lab", participants: 0, status: "Available" }
                    ].map((room, index) => (
                      <div key={index} className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="font-medium text-sm">{room.name}</h5>
                          <Badge 
                            variant={room.status === "Active" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {room.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{room.participants} participants</p>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" className="w-full mt-3">
                    <Plus className="w-3 h-3 mr-1" />
                    Create Room
                  </Button>
                </div>

                {/* Interactive Features */}
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Interactive Features
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Live Q&A</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">156 questions</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Real-time Polls</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">3 active</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Virtual Whiteboard</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">12 collaborators</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Screen Sharing</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Presenter only</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hybrid Analytics */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Hybrid Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <h4 className="font-semibold mb-2">Engagement Distribution</h4>
                    <div className="relative w-32 h-32 mx-auto">
                      <svg width="128" height="128" viewBox="0 0 128 128">
                        <circle cx="64" cy="64" r="56" fill="none" stroke="#E5E7EB" strokeWidth="12" />
                        <circle 
                          cx="64" 
                          cy="64" 
                          r="56" 
                          fill="none" 
                          stroke="#3B82F6" 
                          strokeWidth="12"
                          strokeDasharray={`${(liveSessionData.virtualAttendees / liveSessionData.totalAttendees) * 351.86} 351.86`}
                          transform="rotate(-90 64 64)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-lg font-bold">68%</p>
                          <p className="text-xs text-muted-foreground">Virtual</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-4 mt-3 text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                        <span>Virtual (68%)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
                        <span>In-person (32%)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Globe className="w-6 h-6 mx-auto mb-1 text-blue-600" />
                      <p className="font-semibold">47</p>
                      <p className="text-xs text-muted-foreground">Countries represented</p>
                    </div>

                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Zap className="w-6 h-6 mx-auto mb-1 text-green-600" />
                      <p className="font-semibold">94%</p>
                      <p className="text-xs text-muted-foreground">Virtual satisfaction</p>
                    </div>

                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <Clock className="w-6 h-6 mx-auto mb-1 text-purple-600" />
                      <p className="font-semibold">2.5h</p>
                      <p className="text-xs text-muted-foreground">Avg. session time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Share2 className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <h4 className="font-semibold text-sm mb-1">Share Hybrid Link</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Send virtual access to remote attendees
                  </p>
                  <Button size="sm" className="w-full">
                    Generate Link
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}