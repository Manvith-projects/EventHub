import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { 
  Shield, 
  Mic, 
  Wifi,
  Download,
  Key,
  Coins,
  WifiOff,
  Database,
  Clock,
  Globe,
  Smartphone,
  QrCode,
  CreditCard,
  Lock,
  Fingerprint,
  Eye,
  Users,
  Calendar,
  MapPin,
  Bell,
  Settings,
  Headphones,
  Volume2,
  Star,
  Zap,
  Award,
  TrendingUp,
  BarChart3,
  Activity
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState, useEffect } from "react";

export function TechInnovationSection() {
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [blockchainEnabled, setBlockchainEnabled] = useState(true);
  const [offlineProgress, setOfflineProgress] = useState(0);

  // Simulate offline sync progress
  useEffect(() => {
    if (isOfflineMode) {
      const interval = setInterval(() => {
        setOfflineProgress(prev => (prev >= 100 ? 0 : prev + 10));
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isOfflineMode]);

  // Blockchain ticket data
  const blockchainTickets = [
    {
      id: "NFT-001",
      eventName: "AI Innovation Hackathon",
      tokenId: "0x1a2b3c4d5e6f...",
      owner: "0xabcd1234...",
      tier: "VIP",
      transferable: true,
      verified: true,
      value: "0.5 ETH",
      resalePrice: "0.7 ETH"
    },
    {
      id: "NFT-002",
      eventName: "Tech Conference 2025",
      tokenId: "0x2b3c4d5e6f7g...",
      owner: "0xefgh5678...",
      tier: "General",
      transferable: false,
      verified: true,
      value: "0.2 ETH",
      resalePrice: null
    }
  ];

  // Voice commands
  const voiceCommands = [
    { command: "Show my schedule", description: "Display personalized agenda", frequency: 45 },
    { command: "Find networking events", description: "List upcoming networking opportunities", frequency: 32 },
    { command: "Book meeting room", description: "Reserve available spaces", frequency: 28 },
    { command: "Get directions", description: "Navigate to event locations", frequency: 54 },
    { command: "Set reminder", description: "Create event notifications", frequency: 38 },
    { command: "Contact organizer", description: "Connect with event team", frequency: 19 }
  ];

  // PWA metrics
  const pwaMetrics = [
    { metric: "Installation Rate", value: "23%", trend: "+5%", color: "text-blue-600" },
    { metric: "Offline Usage", value: "67%", trend: "+12%", color: "text-green-600" },
    { metric: "Load Time", value: "1.2s", trend: "-0.3s", color: "text-purple-600" },
    { metric: "Cache Hit Rate", value: "94%", trend: "+8%", color: "text-orange-600" }
  ];

  // Offline sync data
  const offlineData = [
    { time: '10:00', dataSize: 2.4, syncSuccess: 98 },
    { time: '10:15', dataSize: 3.1, syncSuccess: 96 },
    { time: '10:30', dataSize: 2.8, syncSuccess: 99 },
    { time: '10:45', dataSize: 4.2, syncSuccess: 97 },
    { time: '11:00', dataSize: 3.6, syncSuccess: 98 }
  ];

  // Security metrics
  const securityMetrics = {
    totalTransactions: 15420,
    fraudPrevented: 47,
    verificationRate: 99.7,
    gasOptimization: 23
  };

  const getVoiceIcon = (command: string) => {
    if (command.includes('schedule') || command.includes('agenda')) return Calendar;
    if (command.includes('networking')) return Users;
    if (command.includes('room')) return MapPin;
    if (command.includes('directions')) return MapPin;
    if (command.includes('reminder')) return Bell;
    return Headphones;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Technical Innovation Hub
          </h1>
          <p className="text-muted-foreground">Blockchain ticketing, voice AI, and PWA capabilities</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Tech Settings
          </Button>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            System Status
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Blockchain Tickets</p>
                <p className="text-2xl font-bold">15,420</p>
                <p className="text-sm text-green-600">100% verified</p>
              </div>
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Voice Interactions</p>
                <p className="text-2xl font-bold">8,947</p>
                <p className="text-sm text-purple-600">+34% today</p>
              </div>
              <Mic className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">PWA Installs</p>
                <p className="text-2xl font-bold">2,847</p>
                <p className="text-sm text-orange-600">23% install rate</p>
              </div>
              <Smartphone className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline Users</p>
                <p className="text-2xl font-bold">1,904</p>
                <p className="text-sm text-green-600">67% of mobile users</p>
              </div>
              <WifiOff className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="blockchain" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="blockchain" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Blockchain Ticketing</span>
          </TabsTrigger>
          <TabsTrigger value="voice" className="flex items-center space-x-2">
            <Mic className="w-4 h-4" />
            <span>Voice Assistant</span>
          </TabsTrigger>
          <TabsTrigger value="pwa" className="flex items-center space-x-2">
            <Smartphone className="w-4 h-4" />
            <span>PWA & Offline</span>
          </TabsTrigger>
        </TabsList>

        {/* Blockchain Ticketing */}
        <TabsContent value="blockchain" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Blockchain Tickets Management */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  NFT Ticket Management
                </CardTitle>
                <CardDescription>Blockchain-based tickets with fraud prevention and resale capabilities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {blockchainTickets.map((ticket, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold">{ticket.eventName}</h4>
                          <Badge className={`${
                            ticket.tier === 'VIP' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {ticket.tier}
                          </Badge>
                          {ticket.verified && (
                            <Badge className="bg-green-100 text-green-800">
                              <Shield className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">Token ID: {ticket.tokenId}</p>
                        <p className="text-sm text-muted-foreground">Owner: {ticket.owner}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{ticket.value}</p>
                        {ticket.resalePrice && (
                          <p className="text-sm text-muted-foreground">Resale: {ticket.resalePrice}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center space-x-2">
                        <QrCode className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Ticket ID: {ticket.id}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3 mr-1" />
                          View on Chain
                        </Button>
                        {ticket.transferable && (
                          <Button size="sm">
                            <CreditCard className="w-3 h-3 mr-1" />
                            Transfer
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Security Metrics */}
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Lock className="w-4 h-4 mr-2" />
                    Security Overview
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Transactions</p>
                      <p className="font-semibold">{securityMetrics.totalTransactions.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Fraud Prevented</p>
                      <p className="font-semibold text-red-600">{securityMetrics.fraudPrevented}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Verification Rate</p>
                      <p className="font-semibold text-green-600">{securityMetrics.verificationRate}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Gas Optimization</p>
                      <p className="font-semibold text-blue-600">{securityMetrics.gasOptimization}%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Blockchain Controls */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Blockchain Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="blockchain-enabled">Enable Blockchain</Label>
                    <Switch
                      id="blockchain-enabled"
                      checked={blockchainEnabled}
                      onCheckedChange={setBlockchainEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Network</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>Ethereum Mainnet</option>
                      <option>Polygon</option>
                      <option>Arbitrum</option>
                      <option>Optimism</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Gas Price Strategy</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>Automatic</option>
                      <option>Fast</option>
                      <option>Standard</option>
                      <option>Safe</option>
                    </select>
                  </div>

                  <Button className="w-full">
                    <Key className="w-4 h-4 mr-2" />
                    Generate Tickets
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Coins className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <h4 className="font-semibold text-sm mb-1">NFT Marketplace</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Enable ticket resale and transfers
                  </p>
                  <Button size="sm" className="w-full">
                    Configure Marketplace
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Fingerprint className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <h4 className="font-semibold text-sm mb-1">Smart Contracts</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    View deployed contracts and transactions
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    View Contracts
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Voice Assistant */}
        <TabsContent value="voice" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Voice Commands */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mic className="w-5 h-5 mr-2" />
                  Voice Assistant Integration
                </CardTitle>
                <CardDescription>Natural language commands for event navigation and management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Voice Control Panel */}
                <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold flex items-center">
                      <Volume2 className="w-4 h-4 mr-2" />
                      Voice Recognition
                    </h4>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <p className="font-semibold">8,947</p>
                      <p className="text-muted-foreground">Commands today</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">96%</p>
                      <p className="text-muted-foreground">Accuracy</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">15</p>
                      <p className="text-muted-foreground">Languages</p>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-3">
                    <Mic className="w-3 h-3 mr-1" />
                    Test Voice Command
                  </Button>
                </div>

                {/* Popular Commands */}
                <div>
                  <h4 className="font-semibold mb-3">Most Used Commands</h4>
                  <div className="space-y-3">
                    {voiceCommands.map((cmd, index) => {
                      const Icon = getVoiceIcon(cmd.command);
                      return (
                        <div key={index} className="flex items-center p-3 border rounded-lg">
                          <Icon className="w-4 h-4 mr-3 text-blue-600" />
                          <div className="flex-1">
                            <h5 className="font-medium text-sm">"{cmd.command}"</h5>
                            <p className="text-xs text-muted-foreground">{cmd.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-sm">{cmd.frequency}</p>
                            <p className="text-xs text-muted-foreground">uses/day</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Voice Analytics */}
                <div>
                  <h4 className="font-semibold mb-3">Usage Analytics</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={[
                      { time: '8AM', commands: 45 },
                      { time: '10AM', commands: 125 },
                      { time: '12PM', commands: 230 },
                      { time: '2PM', commands: 340 },
                      { time: '4PM', commands: 280 },
                      { time: '6PM', commands: 150 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="commands" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Voice Settings */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Voice Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="voice-enabled">Voice Assistant</Label>
                    <Switch
                      id="voice-enabled"
                      checked={voiceEnabled}
                      onCheckedChange={setVoiceEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Voice Model</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>OpenAI Whisper</option>
                      <option>Google Speech-to-Text</option>
                      <option>Azure Cognitive Services</option>
                      <option>Amazon Transcribe</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Response Language</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                      <option>Japanese</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Wake Word</Label>
                    <Input defaultValue="Hey EventHub" />
                  </div>

                  <Button className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Train Custom Model
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Headphones className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <h4 className="font-semibold text-sm mb-1">Smart Integrations</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Works with Alexa, Google, and Siri
                  </p>
                  <Button size="sm" className="w-full">
                    Setup Integrations
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* PWA & Offline */}
        <TabsContent value="pwa" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* PWA Performance */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Progressive Web App
                </CardTitle>
                <CardDescription>Native-like performance with offline capabilities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* PWA Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  {pwaMetrics.map((metric, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">{metric.metric}</h4>
                        <Badge variant="outline" className="text-xs">
                          {metric.trend}
                        </Badge>
                      </div>
                      <p className={`text-xl font-bold ${metric.color}`}>{metric.value}</p>
                    </div>
                  ))}
                </div>

                {/* Offline Mode Control */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold flex items-center">
                      <WifiOff className="w-4 h-4 mr-2" />
                      Offline Mode
                    </h4>
                    <Switch checked={isOfflineMode} onCheckedChange={setIsOfflineMode} />
                  </div>
                  
                  {isOfflineMode && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>Syncing offline data...</span>
                        <span>{offlineProgress}%</span>
                      </div>
                      <Progress value={offlineProgress} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        Data will sync automatically when connection is restored
                      </p>
                    </div>
                  )}
                </div>

                {/* Offline Features */}
                <div>
                  <h4 className="font-semibold mb-3">Available Offline</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { feature: "Event Schedule", icon: Calendar, cached: true },
                      { feature: "Speaker Profiles", icon: Users, cached: true },
                      { feature: "Venue Maps", icon: MapPin, cached: true },
                      { feature: "Tickets & QR Codes", icon: QrCode, cached: true },
                      { feature: "Notes & Favorites", icon: Star, cached: false },
                      { feature: "Live Updates", icon: Activity, cached: false }
                    ].map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div 
                          key={index}
                          className={`flex items-center p-2 rounded-lg ${
                            item.cached ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-900/20'
                          }`}
                        >
                          <Icon className="w-4 h-4 mr-2" />
                          <span className="text-sm">{item.feature}</span>
                          {item.cached && (
                            <Download className="w-3 h-3 ml-auto text-green-600" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sync Analytics */}
                <div>
                  <h4 className="font-semibold mb-3">Offline Sync Performance</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={offlineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="syncSuccess" 
                        stroke="#10B981" 
                        fill="#10B981" 
                        fillOpacity={0.3}
                        name="Sync Success %"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* PWA Controls */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">App Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Cache Strategy</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>Cache First</option>
                      <option>Network First</option>
                      <option>Stale While Revalidate</option>
                      <option>Network Only</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Cache Size Limit</Label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>50 MB</option>
                      <option>100 MB</option>
                      <option>200 MB</option>
                      <option>500 MB</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications">Push Notifications</Label>
                    <Switch id="push-notifications" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="background-sync">Background Sync</Label>
                    <Switch id="background-sync" defaultChecked />
                  </div>

                  <Button className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Update Cache
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Database className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <h4 className="font-semibold text-sm mb-1">Storage Used</h4>
                  <p className="text-2xl font-bold">47 MB</p>
                  <p className="text-xs text-muted-foreground mb-3">of 100 MB available</p>
                  <Progress value={47} className="mb-3" />
                  <Button size="sm" variant="outline" className="w-full">
                    Clear Cache
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Globe className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <h4 className="font-semibold text-sm mb-1">PWA Install</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Add to home screen for native experience
                  </p>
                  <Button size="sm" className="w-full">
                    Install App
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