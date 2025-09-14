import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Eye,
  Target,
  ShoppingCart,
  CreditCard,
  BarChart3,
  PieChart,
  Calendar,
  MapPin,
  Clock,
  Star,
  Award,
  Handshake,
  Globe,
  Zap,
  Filter,
  Download,
  Settings,
  Plus,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export function BusinessDashboardSection() {
  const [selectedSponsor, setSelectedSponsor] = useState("all");
  const [timeRange, setTimeRange] = useState("7d");

  // Sponsor ROI data
  const sponsorROI = [
    {
      sponsor: "TechCorp",
      logo: null,
      tier: "Platinum",
      investment: 50000,
      leads: 1250,
      impressions: 125000,
      boothVisits: 450,
      roi: 340,
      satisfaction: 4.8,
      renewalLikelihood: 92
    },
    {
      sponsor: "InnovateAI",
      logo: null,
      tier: "Gold",
      investment: 25000,
      leads: 680,
      impressions: 85000,
      boothVisits: 320,
      roi: 280,
      satisfaction: 4.6,
      renewalLikelihood: 87
    },
    {
      sponsor: "GreenTech Solutions",
      logo: null,
      tier: "Silver",
      investment: 15000,
      leads: 420,
      impressions: 55000,
      boothVisits: 190,
      roi: 220,
      satisfaction: 4.4,
      renewalLikelihood: 75
    }
  ];

  // Dynamic pricing data
  const pricingTrends = [
    { date: '2025-01-01', basePrice: 199, dynamicPrice: 179, demand: 0.3, earlyBird: true },
    { date: '2025-01-15', basePrice: 199, dynamicPrice: 189, demand: 0.5, earlyBird: true },
    { date: '2025-02-01', basePrice: 199, dynamicPrice: 199, demand: 0.7, earlyBird: false },
    { date: '2025-02-15', basePrice: 199, dynamicPrice: 219, demand: 0.8, earlyBird: false },
    { date: '2025-03-01', basePrice: 199, dynamicPrice: 249, demand: 0.9, earlyBird: false },
    { date: '2025-03-10', basePrice: 199, dynamicPrice: 279, demand: 0.95, earlyBird: false }
  ];

  // Marketplace data
  const marketplaceItems = [
    {
      id: 1,
      name: "Event T-Shirt",
      category: "Merchandise",
      price: 29.99,
      sales: 340,
      revenue: 10196.60,
      image: null,
      rating: 4.7
    },
    {
      id: 2,
      name: "Networking Lunch",
      category: "Catering",
      price: 45.00,
      sales: 230,
      revenue: 10350.00,
      image: null,
      rating: 4.9
    },
    {
      id: 3,
      name: "VIP Lounge Access",
      category: "Experience",
      price: 149.99,
      sales: 85,
      revenue: 12749.15,
      image: null,
      rating: 4.8
    },
    {
      id: 4,
      name: "Tech Startup Handbook",
      category: "Digital",
      price: 19.99,
      sales: 567,
      revenue: 11334.33,
      image: null,
      rating: 4.6
    }
  ];

  // Revenue analytics
  const revenueData = [
    { month: 'Jan', tickets: 15600, sponsors: 25000, marketplace: 8400, total: 49000 },
    { month: 'Feb', tickets: 28900, sponsors: 35000, marketplace: 12600, total: 76500 },
    { month: 'Mar', tickets: 45200, sponsors: 50000, marketplace: 18900, total: 114100 }
  ];

  const tierColors = {
    'Platinum': 'bg-gray-300 text-gray-800',
    'Gold': 'bg-yellow-200 text-yellow-800',
    'Silver': 'bg-gray-200 text-gray-700'
  };

  const getTrendIcon = (value: number) => {
    return value > 0 ? <ArrowUp className="w-4 h-4 text-green-500" /> : <ArrowDown className="w-4 h-4 text-red-500" />;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Business & Monetization Hub
          </h1>
          <p className="text-muted-foreground">Sponsor ROI, dynamic pricing, and marketplace analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">$114,100</p>
                <div className="flex items-center text-sm text-green-600">
                  {getTrendIcon(18.5)}
                  <span className="ml-1">+18.5%</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ticket Sales</p>
                <p className="text-2xl font-bold">$45,200</p>
                <div className="flex items-center text-sm text-green-600">
                  {getTrendIcon(12.3)}
                  <span className="ml-1">+12.3%</span>
                </div>
              </div>
              <CreditCard className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sponsorships</p>
                <p className="text-2xl font-bold">$50,000</p>
                <div className="flex items-center text-sm text-green-600">
                  {getTrendIcon(25.0)}
                  <span className="ml-1">+25.0%</span>
                </div>
              </div>
              <Handshake className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Marketplace</p>
                <p className="text-2xl font-bold">$18,900</p>
                <div className="flex items-center text-sm text-green-600">
                  {getTrendIcon(34.2)}
                  <span className="ml-1">+34.2%</span>
                </div>
              </div>
              <ShoppingCart className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="sponsors" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sponsors" className="flex items-center space-x-2">
            <Handshake className="w-4 h-4" />
            <span>Sponsor Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="pricing" className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Dynamic Pricing</span>
          </TabsTrigger>
          <TabsTrigger value="marketplace" className="flex items-center space-x-2">
            <ShoppingCart className="w-4 h-4" />
            <span>Marketplace</span>
          </TabsTrigger>
        </TabsList>

        {/* Sponsor Dashboard */}
        <TabsContent value="sponsors" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Sponsor ROI Analytics */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Sponsor ROI Analytics
                </CardTitle>
                <CardDescription>Real-time metrics for sponsor engagement and return on investment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sponsorROI.map((sponsor, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                            <span className="font-bold text-lg">{sponsor.sponsor[0]}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">{sponsor.sponsor}</h4>
                            <Badge className={tierColors[sponsor.tier as keyof typeof tierColors]}>
                              {sponsor.tier}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">{sponsor.roi}% ROI</p>
                          <p className="text-sm text-muted-foreground">Investment: ${sponsor.investment.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <p className="font-semibold">{sponsor.leads}</p>
                          <p className="text-muted-foreground">Leads</p>
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{(sponsor.impressions / 1000).toFixed(0)}K</p>
                          <p className="text-muted-foreground">Impressions</p>
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{sponsor.boothVisits}</p>
                          <p className="text-muted-foreground">Booth Visits</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center">
                            <Star className="w-3 h-3 text-yellow-500 mr-1" />
                            <span className="font-semibold">{sponsor.satisfaction}</span>
                          </div>
                          <p className="text-muted-foreground">Satisfaction</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Renewal Likelihood</span>
                          <span className="text-sm font-semibold">{sponsor.renewalLikelihood}%</span>
                        </div>
                        <Progress value={sponsor.renewalLikelihood} className="mt-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Sponsor Engagement */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Live Sponsor Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Eye className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <p className="text-2xl font-bold">2,847</p>
                    <p className="text-sm text-muted-foreground">Live booth visitors</p>
                  </div>

                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Target className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-sm text-muted-foreground">New leads today</p>
                  </div>

                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Award className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                    <p className="text-2xl font-bold">4.8</p>
                    <p className="text-sm text-muted-foreground">Avg rating</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Plus className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <h4 className="font-semibold text-sm mb-1">Add New Sponsor</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Onboard sponsors with custom packages
                  </p>
                  <Button size="sm" className="w-full">
                    Create Package
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Dynamic Pricing */}
        <TabsContent value="pricing" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Pricing Trends */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  AI Dynamic Pricing Engine
                </CardTitle>
                <CardDescription>Automated ticket pricing based on demand, time, and attendee behavior</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={pricingTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                    <YAxis />
                    <Tooltip 
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      formatter={(value: number, name: string) => [`$${value}`, name === 'basePrice' ? 'Base Price' : 'Dynamic Price']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="basePrice" 
                      stroke="#94A3B8" 
                      strokeDasharray="5 5"
                      name="Base Price"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="dynamicPrice" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      name="Dynamic Price"
                    />
                  </LineChart>
                </ResponsiveContainer>

                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="font-semibold text-blue-600">$279</p>
                    <p className="text-muted-foreground">Current Price</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="font-semibold text-green-600">+40%</p>
                    <p className="text-muted-foreground">Price Increase</p>
                  </div>
                  <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="font-semibold text-orange-600">95%</p>
                    <p className="text-muted-foreground">Demand Level</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Controls */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pricing Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Base Price</label>
                    <div className="text-2xl font-bold">$199</div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">AI Multiplier</label>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">1.0x</span>
                      <div className="flex-1 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-3 rounded-full">
                        <div className="w-4 h-4 bg-white border-2 border-red-500 rounded-full transform translate-x-full -translate-y-0.5"></div>
                      </div>
                      <span className="text-sm">2.0x</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Current: 1.4x (High Demand)</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Price Factors</label>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span>Time to Event</span>
                        <span className="text-red-600">+20%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Registration Velocity</span>
                        <span className="text-red-600">+15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Capacity Remaining</span>
                        <span className="text-orange-600">+10%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Market Demand</span>
                        <span className="text-red-600">+8%</span>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Rules
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <h4 className="font-semibold text-sm mb-1">AI Recommendation</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Increase base price by $25 for optimal revenue
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    Apply Suggestion
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Marketplace */}
        <TabsContent value="marketplace" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Marketplace Items */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Marketplace Performance
                </CardTitle>
                <CardDescription>Add-ons, merchandise, and digital goods sales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marketplaceItems.map((item) => (
                    <div key={item.id} className="flex items-center p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mr-4">
                        <ShoppingCart className="w-6 h-6 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <Badge variant="outline" className="text-xs">{item.category}</Badge>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 text-yellow-500 mr-1" />
                            <span className="text-sm">{item.rating}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Price</p>
                            <p className="font-semibold">${item.price}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Sales</p>
                            <p className="font-semibold">{item.sales}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Revenue</p>
                            <p className="font-semibold text-green-600">${item.revenue.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">Edit</Button>
                        <Button size="sm">View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Revenue Breakdown */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, '']} />
                      <Area type="monotone" dataKey="tickets" stackId="1" stroke="#3B82F6" fill="#3B82F6" name="Tickets" />
                      <Area type="monotone" dataKey="sponsors" stackId="1" stroke="#10B981" fill="#10B981" name="Sponsors" />
                      <Area type="monotone" dataKey="marketplace" stackId="1" stroke="#F59E0B" fill="#F59E0B" name="Marketplace" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Plus className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <h4 className="font-semibold text-sm mb-1">Add New Item</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Create merchandise or add-on services
                  </p>
                  <Button size="sm" className="w-full">
                    Create Item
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