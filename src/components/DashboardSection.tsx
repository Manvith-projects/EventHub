import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Target, 
  Eye, 
  MessageSquare, 
  Star, 
  Award,
  Activity,
  Globe,
  Zap,
  DollarSign,
  Clock,
  UserPlus
} from "lucide-react";

export function DashboardSection() {
  const stats = [
    {
      title: "Total Events Created",
      value: "24",
      change: "+12%",
      trend: "up",
      icon: Calendar,
      color: "text-blue-600"
    },
    {
      title: "Total Registrations",
      value: "1,847",
      change: "+23%",
      trend: "up",
      icon: Users,
      color: "text-green-600"
    },
    {
      title: "Avg. Event Rating",
      value: "4.8",
      change: "+0.3",
      trend: "up",
      icon: Star,
      color: "text-yellow-600"
    },
    {
      title: "Revenue Generated",
      value: "$12,450",
      change: "+18%",
      trend: "up",
      icon: DollarSign,
      color: "text-purple-600"
    }
  ];

  const recentEvents = [
    {
      id: 1,
      title: "AI Innovation Hackathon",
      status: "Live",
      registrations: 1240,
      capacity: 2000,
      rating: 4.8,
      revenue: "$2,400",
      date: "Mar 15-17, 2025"
    },
    {
      id: 2,
      title: "Web3 Developer Conference",
      status: "Upcoming",
      registrations: 856,
      capacity: 1500,
      rating: 4.9,
      revenue: "$4,280",
      date: "Apr 22-24, 2025"
    },
    {
      id: 3,
      title: "Design Thinking Workshop",
      status: "Completed",
      registrations: 150,
      capacity: 200,
      rating: 4.7,
      revenue: "$1,500",
      date: "Feb 28, 2025"
    }
  ];

  const analyticsData = [
    { month: 'Jan', registrations: 420, events: 8, revenue: 2400 },
    { month: 'Feb', registrations: 680, events: 12, revenue: 4200 },
    { month: 'Mar', registrations: 1240, events: 15, revenue: 6800 },
    { month: 'Apr', registrations: 980, events: 11, revenue: 5600 },
    { month: 'May', registrations: 1560, events: 18, revenue: 8900 },
    { month: 'Jun', registrations: 1890, events: 22, revenue: 12400 }
  ];

  const categoryData = [
    { name: 'Hackathons', value: 35, color: '#3B82F6' },
    { name: 'Conferences', value: 25, color: '#10B981' },
    { name: 'Workshops', value: 20, color: '#F59E0B' },
    { name: 'Competitions', value: 15, color: '#8B5CF6' },
    { name: 'Others', value: 5, color: '#EF4444' }
  ];

  const topPerformers = [
    { name: "AI Innovation Hackathon", registrations: 1240, rating: 4.8, revenue: 2400 },
    { name: "React Native Workshop", registrations: 856, rating: 4.9, revenue: 1280 },
    { name: "Startup Pitch Competition", registrations: 645, rating: 4.7, revenue: 3200 },
    { name: "UX Design Bootcamp", registrations: 532, rating: 4.6, revenue: 1600 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-500';
      case 'Upcoming': return 'bg-blue-500';
      case 'Completed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive insights into your event performance</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Activity className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Eye className="w-4 h-4 mr-2" />
            Live Metrics
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-500">{stat.change}</span>
                      <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full bg-opacity-10 ${stat.color.replace('text-', 'bg-')}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Registration Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Registration Trends</CardTitle>
            <CardDescription>Monthly registration and event creation data</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="registrations" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  name="Registrations"
                />
                <Line 
                  type="monotone" 
                  dataKey="events" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  name="Events Created"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Event Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Event Categories</CardTitle>
            <CardDescription>Distribution of events by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Events Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Events</CardTitle>
          <CardDescription>Performance overview of your latest events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(event.status)}`}></div>
                    <Badge variant={event.status === 'Live' ? 'default' : event.status === 'Upcoming' ? 'secondary' : 'outline'}>
                      {event.status}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <p className="font-semibold">{event.registrations}</p>
                    <p className="text-muted-foreground">Registered</p>
                  </div>
                  <div className="text-center">
                    <Progress value={(event.registrations / event.capacity) * 100} className="w-16 h-2" />
                    <p className="text-muted-foreground">{Math.round((event.registrations / event.capacity) * 100)}% Full</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-semibold">{event.rating}</span>
                    </div>
                    <p className="text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-green-600">{event.revenue}</p>
                    <p className="text-muted-foreground">Revenue</p>
                  </div>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Performing Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Top Performing Events
          </CardTitle>
          <CardDescription>Your most successful events by various metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topPerformers}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="registrations" fill="#3B82F6" name="Registrations" />
              <Bar dataKey="revenue" fill="#10B981" name="Revenue ($)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-900/10">
        <CardHeader>
          <CardTitle className="flex items-center text-blue-700 dark:text-blue-400">
            <Zap className="w-5 h-5 mr-2" />
            AI-Powered Insights
          </CardTitle>
          <CardDescription>Smart recommendations to improve your events</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
                <h4 className="font-semibold">Peak Registration Time</h4>
              </div>
              <p className="text-sm text-muted-foreground">Your events get 67% more registrations when announced on Tuesday afternoons.</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
              <div className="flex items-center mb-2">
                <Users className="w-5 h-5 text-blue-500 mr-2" />
                <h4 className="font-semibold">Optimal Team Size</h4>
              </div>
              <p className="text-sm text-muted-foreground">Hackathon teams of 3-4 members show 85% higher completion rates.</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
              <div className="flex items-center mb-2">
                <Clock className="w-5 h-5 text-orange-500 mr-2" />
                <h4 className="font-semibold">Duration Sweet Spot</h4>
              </div>
              <p className="text-sm text-muted-foreground">2-day events have the highest satisfaction rates in your portfolio.</p>
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
              <div className="flex items-center mb-2">
                <Target className="w-5 h-5 text-purple-500 mr-2" />
                <h4 className="font-semibold">Category Opportunity</h4>
              </div>
              <p className="text-sm text-muted-foreground">AI/ML events show 45% higher engagement. Consider more in this category.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}