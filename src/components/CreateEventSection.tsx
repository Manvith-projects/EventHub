import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Calendar, MapPin, Users, DollarSign, Palette, Wand2, Eye, Save, Globe, Lock, Zap, Clock, Trophy, Target } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CreateEventSection() {
  const [eventType, setEventType] = useState("");
  const [isVirtual, setIsVirtual] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("modern");
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    time: "",
    location: "",
    maxParticipants: "",
    registrationFee: "",
    prizes: "",
    tags: [] as string[],
    isPublic: true,
    allowTeams: false,
    maxTeamSize: "4"
  });

  const eventTypes = [
    { id: "hackathon", name: "Hackathon", icon: Zap, description: "Coding competition with time constraints" },
    { id: "conference", name: "Conference", icon: Users, description: "Educational talks and networking" },
    { id: "workshop", name: "Workshop", icon: Target, description: "Hands-on learning experience" },
    { id: "competition", name: "Competition", icon: Trophy, description: "Skill-based contests and challenges" },
    { id: "webinar", name: "Webinar", icon: Globe, description: "Online educational sessions" },
    { id: "meetup", name: "Meetup", icon: Users, description: "Casual networking and discussions" }
  ];

  const themes = [
    { id: "modern", name: "Modern Tech", preview: "bg-gradient-to-br from-blue-500 to-purple-600", description: "Clean, contemporary design" },
    { id: "neon", name: "Neon Cyber", preview: "bg-gradient-to-br from-pink-500 to-cyan-500", description: "Futuristic cyberpunk style" },
    { id: "nature", name: "Green Tech", preview: "bg-gradient-to-br from-green-500 to-blue-500", description: "Eco-friendly theme" },
    { id: "corporate", name: "Corporate", preview: "bg-gradient-to-br from-gray-600 to-blue-700", description: "Professional business look" },
    { id: "creative", name: "Creative Arts", preview: "bg-gradient-to-br from-orange-500 to-pink-500", description: "Vibrant creative design" },
    { id: "minimal", name: "Minimal", preview: "bg-gradient-to-br from-slate-400 to-slate-600", description: "Simple, clean aesthetic" }
  ];

  const handleTagAdd = (tag: string) => {
    if (tag && !eventData.tags.includes(tag)) {
      setEventData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    setEventData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const aiSuggestions = [
    "Add live coding challenges",
    "Include mentor matching",
    "Set up team formation tool",
    "Create submission guidelines",
    "Enable real-time judging"
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Create Your Event
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Use our AI-powered event builder to create engaging experiences with drag-and-drop simplicity
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Event Type
              </CardTitle>
              <CardDescription>Choose the type of event you want to create</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {eventTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <Card 
                      key={type.id}
                      className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                        eventType === type.id ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-md'
                      }`}
                      onClick={() => setEventType(type.id)}
                    >
                      <CardContent className="p-4 text-center">
                        <Icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                        <h4 className="font-semibold text-sm">{type.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Essential details about your event</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter event title"
                    value={eventData.title}
                    onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={eventData.category} onValueChange={(value) => setEventData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="health">Health & Wellness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your event, goals, and what participants can expect..."
                  className="min-h-[120px]"
                  value={eventData.description}
                  onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={eventData.date}
                    onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={eventData.time}
                    onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxParticipants">Max Participants</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    placeholder="100"
                    value={eventData.maxParticipants}
                    onChange={(e) => setEventData(prev => ({ ...prev, maxParticipants: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location & Format */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Location & Format
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="virtual"
                  checked={isVirtual}
                  onCheckedChange={setIsVirtual}
                />
                <Label htmlFor="virtual">Virtual Event</Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">
                  {isVirtual ? "Platform / Meeting Link" : "Venue Address"}
                </Label>
                <Input
                  id="location"
                  placeholder={isVirtual ? "Zoom, Teams, or custom platform" : "Enter venue address"}
                  value={eventData.location}
                  onChange={(e) => setEventData(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>

              {eventType === "hackathon" && (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="allowTeams"
                      checked={eventData.allowTeams}
                      onCheckedChange={(checked) => setEventData(prev => ({ ...prev, allowTeams: checked }))}
                    />
                    <Label htmlFor="allowTeams">Allow Teams</Label>
                  </div>
                  {eventData.allowTeams && (
                    <div className="space-y-2">
                      <Label htmlFor="maxTeamSize">Max Team Size</Label>
                      <Select value={eventData.maxTeamSize} onValueChange={(value) => setEventData(prev => ({ ...prev, maxTeamSize: value }))}>
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="4">4</SelectItem>
                          <SelectItem value="5">5</SelectItem>
                          <SelectItem value="6">6</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Theme Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="w-5 h-5 mr-2" />
                Event Theme
              </CardTitle>
              <CardDescription>Choose a visual theme for your event page</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {themes.map((theme) => (
                  <Card 
                    key={theme.id}
                    className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                      selectedTheme === theme.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedTheme(theme.id)}
                  >
                    <CardContent className="p-4">
                      <div className={`w-full h-16 rounded-lg ${theme.preview} mb-3`}></div>
                      <h4 className="font-semibold text-sm">{theme.name}</h4>
                      <p className="text-xs text-muted-foreground">{theme.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* AI Assistant */}
          <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-900/10">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-700 dark:text-blue-400">
                <Wand2 className="w-5 h-5 mr-2" />
                AI Assistant
              </CardTitle>
              <CardDescription>Smart suggestions for your event</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded-lg">
                  <span className="text-sm">{suggestion}</span>
                  <Button size="sm" variant="ghost" className="text-blue-600">
                    Add
                  </Button>
                </div>
              ))}
              <Button className="w-full" variant="outline">
                <Wand2 className="w-4 h-4 mr-2" />
                Get More Suggestions
              </Button>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                Live Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className={`w-full h-32 rounded-lg ${themes.find(t => t.id === selectedTheme)?.preview} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <h3 className="text-white font-bold text-lg">{eventData.title || "Event Title"}</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">{eventData.description || "Event description will appear here..."}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3 mr-1" />
                    {eventData.date || "Date not set"}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3 mr-1" />
                    {eventData.location || "Location not set"}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <Button className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              <Button className="w-full" variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview Event
              </Button>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Globe className="w-4 h-4 mr-2" />
                Publish Event
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}