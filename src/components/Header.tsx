import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Bell, Plus, Search, User, Calendar, BarChart3, Users, Settings, Moon, Sun, Brain, Eye, DollarSign, Leaf, Zap } from "lucide-react";
import { Input } from "./ui/input";
import { useState } from "react";

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  isDark: boolean;
  onThemeToggle: () => void;
}

export function Header({ currentView, onViewChange, isDark, onThemeToggle }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { id: "discover", label: "Discover", icon: Search },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "my-events", label: "My Events", icon: Calendar },
    { id: "teams", label: "Teams", icon: Users },
    { id: "ai-hub", label: "AI Hub", icon: Brain },
    { id: "immersive", label: "Immersive", icon: Eye },
    { id: "business", label: "Business", icon: DollarSign },
    { id: "sustainability", label: "Green", icon: Leaf },
    { id: "tech", label: "Tech", icon: Zap },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onViewChange("discover")}
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              EventHub
            </span>
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            Next-Gen
          </Badge>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentView === item.id ? "default" : "ghost"}
                className="flex items-center space-x-2"
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Button>
            );
          })}
          
          {/* Advanced Features Dropdown */}
          <div className="relative group">
            <Button variant="ghost" className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Advanced</span>
            </Button>
            <div className="absolute top-full left-0 mt-1 w-48 bg-background border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              {navItems.slice(4).map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="w-full justify-start flex items-center space-x-2 rounded-none"
                    onClick={() => onViewChange(item.id)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center space-x-2 flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search events, teams, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onThemeToggle}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="relative"
          >
            <Bell className="h-4 w-4" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center p-0"
            >
              3
            </Badge>
          </Button>

          <Button
            onClick={() => onViewChange("create")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>

          <Button variant="ghost" size="icon">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden border-t px-4 py-2">
        <div className="flex justify-around overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentView === item.id ? "default" : "ghost"}
                size="sm"
                className="flex flex-col items-center space-y-1 h-auto py-2 min-w-0 flex-shrink-0"
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs truncate">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </header>
  );
}